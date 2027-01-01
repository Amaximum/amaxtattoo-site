import { BookingForm } from "@/components/booking-form";
import { BookingLink } from "@/components/booking-navigation";
import Link from "next/link";
import { StudioPhone } from "@/components/studio-phone";
import { siteConfig } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata(
  "/contact",
  "Contact & Tattoo Consultation Requests",
  "Contact AMAX Tattoo in Aurora, Ontario. Share your tattoo idea, ask for a quote and confirm studio hours and availability before travelling.",
);

export default function ContactPage() {
  return (
    <main
      id="main"
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 30% 10%, rgba(124,58,237,0.1) 0%, transparent 50%), #03020a",
      }}
    >
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">

        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            {siteConfig.brand}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-white sm:text-6xl">
            Contact the studio
          </h1>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-violet-500/40 via-purple-500/20 to-transparent" />
        </header>

        <div className="space-y-8">

          {/* Contact info */}
          <section className="glass rounded-2xl p-5 sm:p-7">
            <p className="leading-relaxed text-white/80">{siteConfig.bookingNote}</p>
            <BookingLink source="contact" className="primary-cta mt-4">
              Go to the consultation form
            </BookingLink>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 inline-flex min-h-11 items-center text-violet-200 underline hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-300">Phone</p>
                <StudioPhone />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Studio location</p>
                <p className="mt-1 text-white/65">{siteConfig.serviceArea}</p>
                <p className="mt-2 text-white/80">
                  Confirm the address and time with us before you travel.{" "}
                  <Link href="/locations/aurora" className="text-violet-200 underline">What should I bring to the studio?</Link>
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="glass glass-hover flex items-center gap-3 rounded-xl p-4"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-violet-400">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
                <div>
                  <p className="text-xs text-violet-400 font-semibold uppercase tracking-wider">Instagram</p>
                  <p className="text-sm text-white/75">@amaxtattoo</p>
                </div>
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noreferrer"
                className="glass glass-hover flex items-center gap-3 rounded-xl p-4"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0 text-violet-400">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div>
                  <p className="text-xs text-violet-400 font-semibold uppercase tracking-wider">Facebook</p>
                  <p className="text-sm text-white/75">AMAX Tattoo</p>
                </div>
              </a>
            </div>
          </section>

          {/* Booking form */}
          <section id="booking" tabIndex={-1} className="glass rounded-2xl p-5 sm:p-7">
            <h2 className="font-display mb-6 text-2xl font-bold text-white">
              Tell us about your tattoo
            </h2>
            <BookingForm />
          </section>

        </div>
      </div>
    </main>
  );
}
