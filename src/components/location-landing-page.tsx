import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookingForm, ConsultationPage } from "@/components/booking-form";
import { PortfolioCarousel } from "@/components/portfolio-carousel";
import { StudioPhone } from "@/components/studio-phone";
import { portfolio, portfolioPhoto } from "@/content/portfolio";
import { getLocation, siteConfig } from "@/content/site-content";
import { locationBreadcrumbs } from "@/lib/schema";

export function StudioHighlights() {
  return (
    <dl className="sec-mid grid grid-cols-2 border-y border-white/10 text-center md:grid-cols-4">
      {[
        ["Studio", "Aurora"],
        ["Tattoo artists", "2"],
        ["Portfolio photos", portfolio.length],
        ["Quote currency", "CAD"],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse items-center border-white/10 px-2 py-6 not-last:border-r sm:py-9">
          <dt className="mt-1 text-xs font-semibold tracking-wider text-white/75 uppercase">{label}</dt>
          <dd className="font-display gradient-text text-3xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

type LocationGuide = {
  slug: string;
  photos: number[];
  heading: string;
  children: ReactNode;
  question: string;
  answer: string;
};

export function LocationLandingPage({ slug, photos, heading, children, question, answer }: LocationGuide) {
  const location = getLocation(slug);
  const works = photos.map(portfolioPhoto);
  return (
    <ConsultationPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(locationBreadcrumbs(siteConfig.domain, location)),
      }} />
      <section className="hero-mesh">
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 py-6 text-center sm:px-6 sm:py-12 md:grid-cols-[1.6fr_1fr] md:text-left lg:gap-14 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center justify-center gap-x-2 text-sm text-white/90 md:justify-start">
              <Link className="inline-flex min-h-11 min-w-11 items-center underline" href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link className="inline-flex min-h-11 items-center underline" href="/locations">Locations</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{location.name}</span>
            </nav>
            <p className="eyebrow">AMAX Tattoo · Aurora, Ontario</p>
            <h1 className="font-display mt-4 text-3xl leading-tight font-bold text-white min-[360px]:text-4xl sm:text-5xl lg:text-6xl">
              {slug === "aurora" ? "Tattoo consultations in" : "Tattoos near"}{" "}
              <span className="text-violet-200 italic">{location.name}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/90 min-[360px]:text-lg">{location.intro}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a href="#booking" className="primary-cta">Request a consultation</a>
              <a href="#services" className="secondary-cta">Explore design ideas</a>
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-72 sm:max-w-80 lg:max-w-96">
            <Image src={works[0].src} alt={works[0].alt} fill preload decoding="sync" sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 288px" className="object-contain" />
          </div>
        </div>
      </section>

      <StudioHighlights />

      <section id="services" className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr] lg:gap-14 lg:px-8">
        <div>
          <p className="eyebrow">Custom tattoo planning</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">{heading}</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-white/80 [&_a]:text-violet-300 [&_a]:underline">{children}</div>
        </div>
        <aside className="glass rounded-2xl p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">{question}</h3>
          <p className="mt-4 leading-relaxed text-white/80">{answer}</p>
        </aside>
      </section>

      <section id="portfolio" className="sec-mid py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-8">Selected tattoo photos</h2>
          <PortfolioCarousel items={works} />
          <Link href="/#portfolio" className="mt-3 inline-block py-3 text-violet-300 underline">View the full studio portfolio</Link>
        </div>
      </section>

      <section id="booking" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="glass grid gap-7 rounded-3xl p-5 sm:p-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">Before you visit</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">Talk to our Aurora artists</h2>
            <p className="mt-5 leading-relaxed text-white/80">{siteConfig.bookingNote}</p>
            {slug !== "aurora" && (
              <p className="mt-4 leading-relaxed text-white/80">
                Our studio is in Aurora. <Link className="text-violet-300 underline" href="/locations/aurora">Plan your visit</Link> before leaving {location.name}.
              </p>
            )}
            <p className="mt-4">
              <Link className="inline-block py-2 text-violet-300 underline" href="/faq#visit">Preparation, hygiene and aftercare questions</Link>
            </p>
            <div className="mt-4 flex flex-col items-start border-t border-white/15 pt-4">
              <a className="py-2 text-white/80 hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <StudioPhone />
            </div>
          </div>
          <BookingForm />
        </div>
      </section>

      <nav aria-label="Plan your project" className="mx-auto flex max-w-5xl flex-wrap gap-x-7 gap-y-2 px-4 pb-14 text-violet-200 underline underline-offset-4 sm:px-6 lg:px-8">
        <Link href="/#services" className="py-3">Tattoo services at our Aurora studio</Link>
        <Link href="/faq#pricing" className="py-3">What affects your quote</Link>
        <Link href="/locations" className="py-3">All community guides</Link>
      </nav>
    </ConsultationPage>
  );
}
