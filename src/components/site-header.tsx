"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mainNav, siteConfig } from "@/content/site-content";
import { trackTattooEvent } from "@/lib/analytics";
import { StudioPhone } from "@/components/studio-phone";
import { BookingLink } from "@/components/booking-navigation";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const hasForm = path === "/" || path === "/contact" || path.startsWith("/locations/");

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 1023px) and (min-height: 460px)");
    function updateBar() {
      const viewport = window.visualViewport;
      const keyboard = viewport && viewport.height < window.innerHeight * 0.8;
      const visible = compact.matches && !keyboard && window.scrollY >= window.innerHeight &&
        !Array.from(document.querySelectorAll("#booking, #portfolio, body > footer")).some((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top < window.innerHeight && bounds.bottom > 0;
        });
      setShowBar(visible);
    }
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    window.visualViewport?.addEventListener("resize", updateBar);
    return () => {
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
      window.visualViewport?.removeEventListener("resize", updateBar);
    };
  }, [path]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.target instanceof Node && menuButton.current?.contains(event.target)) return;
      setMenuOpen(false);
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.protocol === "tel:") trackTattooEvent("phone_click");
      else if (link.protocol === "mailto:") trackTattooEvent("email_click");
      else if (link.href === siteConfig.instagram) trackTattooEvent("instagram_click");
      else if (link.hash === "#booking") trackTattooEvent("consultation_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      className="site-header sticky top-0 z-50 border-b border-white/15 bg-background"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-[clamp(4px,1.8vw,18px)] px-[clamp(8px,3vw,32px)] py-1.5 lg:py-2">
        <Link
          href="/"
          aria-label="AMAX Tattoo home"
          className="group flex min-h-[44px] shrink-0 items-center gap-2"
        >
          <Image
            src="/logotip.png"
            alt=""
            width={60}
            height={45}
            className="h-auto w-[44px] min-[360px]:w-[56px]"
          />
          <div className="site-wordmark hidden flex-col leading-none min-[520px]:flex">
            <span className="font-display text-base font-bold tracking-wider text-white transition group-hover:text-violet-300 sm:text-lg">
              {siteConfig.brand.split(" ")[0]}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Tattoo Studio
            </span>
          </div>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={path === item.href ? "page" : undefined}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white aria-[current=page]:text-violet-200"
              >
                {item.label}
              </Link>
            ))}
        </nav>
        <div className="header-actions ml-auto flex items-center gap-1.5 sm:gap-3 lg:ml-0" data-bottom={showBar && !menuOpen}>
          <StudioPhone compact />
          <BookingLink source="header" className="primary-cta" aria-label="Book Consultation" href={hasForm ? "#booking" : "/contact#booking"}>
            <span>Book<span className="action-detail"> Consultation</span></span>
          </BookingLink>
        </div>
        <button
          type="button"
          ref={menuButton}
          className="flex size-[44px] shrink-0 flex-col items-center justify-center gap-[5px] rounded-lg text-white hover:bg-white/10 lg:hidden"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setMenuOpen((open) => !open);
          }}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full overflow-y-auto border-y border-white/15 bg-background px-4 py-3 shadow-xl lg:hidden"
      >
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            tabIndex={0}
            aria-current={path === item.href ? "page" : undefined}
            className="block rounded-lg px-3 py-3 font-medium text-white/90 hover:bg-white/10 aria-[current=page]:text-violet-200"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
