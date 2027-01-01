import Link from "next/link";
import { serviceLocations, siteConfig } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata(
  "/locations",
  "Visiting Our Aurora Tattoo Studio",
  "Find your community, explore tattoo ideas and plan a visit to Aurora. Ask AMAX Tattoo about consultation options before making the trip.",
);

export default function LocationsPage() {
  return (
    <main
      id="main"
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 60% 10%, rgba(124,58,237,0.1) 0%, transparent 50%), #03020a",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">

        <header className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            {siteConfig.brand}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-white sm:text-6xl">
            Visiting our Aurora studio
          </h1>
          <p className="mt-4 max-w-2xl text-white/75">
            We’re based in Aurora, Ontario. Choose your community for design examples and questions
            to ask before you travel. These are guides, not additional studio locations.
          </p>
          <Link href="/contact#booking" className="mt-3 inline-flex min-h-11 items-center font-semibold text-violet-300 underline underline-offset-4">
            Ask about a visit to Aurora
          </Link>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-violet-500/40 via-purple-500/20 to-transparent" />
        </header>

        <div className="flex flex-wrap justify-center gap-4">
          {serviceLocations.map((location) => (
            <div key={location.slug} className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
              <Link
                href={`/locations/${location.slug}`}
                className="glass glass-hover group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-semibold text-white/90 transition group-hover:text-violet-300">
                    {location.name}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{location.intro}</p>
                <p className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-violet-300 transition group-hover:text-white">
                  Read the guide
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </p>
              </Link>
            </div>
          ))}
        </div>

        <section className="mt-14 glass rounded-2xl p-8">
          <h2 className="font-display text-2xl font-bold text-white">Don’t see your town?</h2>
          <p className="mt-4 text-white/75">
            Start with our <Link href="/#services" className="text-violet-300 underline">tattoo services</Link>{" "}
            and <Link href="/contact" className="text-violet-300 underline">contact us</Link> with your town
            and your idea. Ask what can be planned by email before coming to Aurora.
          </p>
        </section>

      </div>
    </main>
  );
}
