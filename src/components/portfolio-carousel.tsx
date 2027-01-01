"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState, type PointerEvent } from "react";
import { PhotoSelection } from "@/components/booking-form";
import { BookingLink } from "@/components/booking-navigation";
import type { portfolio } from "@/content/portfolio";
import { trackTattooEvent } from "@/lib/analytics";

const pageSize = 12;

export function PortfolioCarousel({ items }: { items: typeof portfolio }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const figure = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const selection = useContext(PhotoSelection);
  const photo = items[index];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        trackTattooEvent("portfolio_view");
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    if (figure.current) observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  if (!selection) throw new Error("The portfolio requires a consultation page.");

  function show(next: number) {
    setIndex((next + items.length) % items.length);
  }

  function openPhoto(next: number) {
    show(next);
    setExpanded(true);
    dialog.current?.showModal();
  }

  const swipe = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      swiped.current = false;
      start.current = event.isPrimary && event.pointerType !== "mouse"
        ? { x: event.clientX, y: event.clientY }
        : null;
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) {
        swiped.current = true;
        show(index + (dx < 0 ? 1 : -1));
      }
    },
  };

  const controls = (
    <div className="flex shrink-0 items-center justify-center gap-3">
      <button type="button" onClick={() => show(index - 1)} aria-label="Previous work" className="gallery-control">←</button>
      <span className="text-sm tabular-nums text-white/90">{index + 1} / {items.length}</span>
      <button type="button" onClick={() => show(index + 1)} aria-label="Next work" className="gallery-control">→</button>
    </div>
  );

  const request = (
    <BookingLink
      source="photo"
      className="primary-cta"
      onClick={() => {
        selection.select(photo);
        trackTattooEvent("photo_select");
        dialog.current?.close();
      }}
    >
      Request a Similar Tattoo
    </BookingLink>
  );

  return (
    <div
      className="space-y-5"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        show(index + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <figure ref={figure} className="glass overflow-hidden rounded-3xl">
        <button
          {...swipe}
          type="button"
          aria-label={`Open photo ${photo.number} full screen: ${photo.alt}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            if (!swiped.current || event.detail === 0) openPhoto(index);
          }}
          className="photo-swipe relative block h-[clamp(18rem,62svh,40rem)] w-full bg-black focus-visible:outline-offset-[-4px]"
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 100vw, 820px"
            draggable={false}
            className="object-contain"
          />
        </button>
        <figcaption className="flex flex-col gap-4 border-t border-white/15 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-200">Photo {photo.number} · Open for full screen</p>
            <p className="mt-1 text-lg font-medium text-white">{photo.alt}</p>
          </div>
          {controls}
        </figcaption>
      </figure>
      <div className="flex flex-wrap items-center gap-3">
        {request}
        <p className="text-sm text-white/80">Photo {photo.number} will be included as inspiration for an original design.</p>
      </div>
      <details onToggle={(event) => {
        setPage(event.currentTarget.open ? Math.floor(index / pageSize) : null);
      }}>
        <summary className="cursor-pointer py-3 font-medium text-violet-300 hover:text-white">
          Browse all {items.length} photos in this gallery
        </summary>
        {page !== null && items.length > pageSize && (
          <div role="group" aria-label="Photo ranges" className="mt-2 flex flex-wrap gap-2">
            {Array.from({ length: Math.ceil(items.length / pageSize) }, (_, n) => (
              <button
                key={n}
                type="button"
                className={page === n ? "primary-cta" : "secondary-cta"}
                aria-pressed={page === n}
                onClick={() => setPage(n)}
              >
                {n * pageSize + 1}–{Math.min(items.length, (n + 1) * pageSize)}
              </button>
            ))}
          </div>
        )}
        {page === null ? (
          <noscript>
            <ul>{items.map((item) => <li key={item.number}><a href={item.src}>{item.alt}</a></li>)}</ul>
          </noscript>
        ) : (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {items.slice(page * pageSize, (page + 1) * pageSize).map((item, offset) => (
              <button
                key={item.number}
                type="button"
                className="portfolio-thumb relative aspect-[4/5] overflow-hidden rounded-lg border-2 border-violet-300/70 bg-black hover:border-white aria-[current=true]:outline-2 aria-[current=true]:outline-offset-2 aria-[current=true]:outline-violet-200"
                aria-label={`Open photo ${item.number}: ${item.alt}`}
                aria-haspopup="dialog"
                aria-current={photo.number === item.number}
                onClick={() => openPhoto(page * pageSize + offset)}
              >
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 639px) 30vw, (max-width: 1023px) 23vw, 172px" fetchPriority="low" className="object-contain" />
              </button>
            ))}
          </div>
        )}
      </details>
      <dialog ref={dialog} className="photo-viewer" aria-label="Full-screen tattoo portfolio" onClose={() => setExpanded(false)}>
        <div className="flex items-center justify-between gap-2">
          <span aria-live="polite" className="text-sm font-semibold">Photo {photo.number}</span>
          <button type="button" className="secondary-cta" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className="photo-swipe relative min-h-0" {...swipe}>
          {expanded && (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              quality={90}
              sizes="(orientation: landscape) min(100vw, 115vh), 100vw"
              fill
              loading="eager"
              draggable={false}
              className="object-contain"
            />
          )}
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-white/90">{photo.alt}</p>
          {controls}
          {request}
        </div>
      </dialog>
    </div>
  );
}
