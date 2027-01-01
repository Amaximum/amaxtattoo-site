import Link from "next/link";
import { mainNav, siteConfig } from "@/content/site-content";
import { StudioPhone } from "@/components/studio-phone";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { BookingLink } from "@/components/booking-navigation";
import { SeasonalToggle } from "@/components/seasonal-effects";
import { LogoMark } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer
      className="border-t border-white/[0.06]"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.08) 0%, transparent 60%), #03020a",
      }}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <LogoMark sizes="120px" className="[--mark-h:64px]" />
            <span className="font-display text-lg font-bold tracking-wider text-white">
              {siteConfig.brand}
            </span>
            <span data-amx-slot="mascot" aria-hidden="true" className="ml-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Two artists, one studio. Explore our work or get in touch to talk through your tattoo idea.
          </p>
          <p className="mt-3 text-sm text-white/70">
            {siteConfig.serviceArea}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Pages
          </p>
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="inline-flex min-h-11 min-w-11 items-center text-sm text-white/80 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Contact
          </p>
          <ul className="text-sm">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="my-2"><StudioPhone /></li>
            <li>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
              >
                Facebook
              </a>
            </li>
          </ul>
          <BookingLink
            source="footer"
            href="/#booking"
            className="primary-cta mt-5"
          >
            Consultation form
          </BookingLink>
        </div>
      </div>

      <div className="border-t border-white/[0.04] py-5 text-center text-xs text-white/65">
        <p>
          © {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.
          <span aria-hidden="true" className="mx-2">·</span>
          Aurora, Ontario, Canada
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5">
          <AnalyticsConsent settings />
          <SeasonalToggle />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-white/60">
          <a
            href="https://amaximumconstruction.com/"
            target="_blank"
            rel="noreferrer"
            className="py-2 transition hover:text-white"
          >
            amaximumconstruction.com
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://besttorontodecks.com/"
            target="_blank"
            rel="noreferrer"
            className="py-2 transition hover:text-white"
          >
            besttorontodecks.com
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://npak.ca/"
            target="_blank"
            rel="noreferrer"
            className="py-2 transition hover:text-white"
          >
            npak.ca
          </a>
        </div>
      </div>
    </footer>
  );
}
