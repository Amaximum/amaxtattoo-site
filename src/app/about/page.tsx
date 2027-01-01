import Link from "next/link";
import { BookingLink } from "@/components/booking-navigation";
import { siteConfig } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata(
  "/about",
  "Our Two Tattoo Artists in Aurora",
  "Get to know AMAX Tattoo through our portfolio. See how to choose between our two Aurora artists, discuss a custom design and ask for an estimate.",
);

export default function AboutPage() {
  return (
    <main
      id="main"
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 80% 10%, rgba(124,58,237,0.1) 0%, transparent 50%), #03020a",
      }}
    >
      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">

        <header className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
            {siteConfig.brand}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold text-white sm:text-6xl">
            Two tattoo artists in <span className="gradient-text italic">Aurora</span>
          </h1>
          <BookingLink source="about" href="/contact#booking" className="mt-4 inline-flex min-h-11 items-center font-semibold text-violet-300 underline underline-offset-4">
            Ask about an artist’s availability
          </BookingLink>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-violet-500/40 via-purple-500/20 to-transparent" />
        </header>

        <div className="space-y-8">

          <section className="glass rounded-2xl p-8">
            <p className="leading-relaxed text-white/80">
              {siteConfig.about}
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              Browse the <Link href="/#portfolio" className="text-violet-300 underline">studio portfolio</Link>{" "}
              or find AMAX Tattoo on{" "}
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="text-violet-400 underline hover:text-violet-300 transition">Instagram</a>
              {" "}and{" "}
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="text-violet-400 underline hover:text-violet-300 transition">Facebook</a>
              .
            </p>
          </section>

          <section className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-8">
            <h2 className="font-display mb-4 text-2xl font-bold text-white">
              How do I choose a tattoo artist?
            </h2>
            <p className="leading-relaxed text-white/80">
              For a floral piece, look at the edges of a petal and the spaces between leaves.
              For a portrait, compare{" "}
              <Link href="/locations/vaughan" className="text-violet-300 underline">black and grey shading</Link>{" "}
              where the light changes across the face. Tell us which
              photo caught your eye and ask to see comparable work by that artist.
              If you have a preference, mention it in your request.
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              For a scene based on a memory, see how a{" "}
              <Link href="/locations/east-gwillimbury" className="text-violet-300 underline">landscape design</Link>{" "}
              can keep one personal detail in focus.
            </p>
          </section>

          <section className="glass rounded-2xl p-8">
            <h2 className="font-display mb-4 text-2xl font-bold text-white">
              Pricing and appointments
            </h2>
            <p className="leading-relaxed text-white/80">
              One small piece with intricate shading can involve more work than a larger outline.
              Share your design, placement and rough dimensions to ask for a quote in Canadian
              dollars. A consultation request starts a conversation; the studio confirms the time separately.
            </p>
          </section>

          <section className="glass rounded-2xl p-8">
            <h2 className="font-display mb-4 text-2xl font-bold text-white">
              Travelling to Aurora
            </h2>
            <p className="leading-relaxed text-white/80">
              Ask whether your first visit will be a design discussion or a tattoo session.
              Check <Link href="/locations/aurora" className="text-violet-300 underline">what to bring to your consultation</Link>{" "}
              and confirm the time and address before travelling.
            </p>
          </section>

          <section className="glass rounded-2xl p-8">
            <h2 className="font-display mb-6 text-2xl font-bold text-white">
              What to ask before a session
            </h2>
            <ul className="space-y-4">
              {[
                "What size will keep the details easy to read?",
                "Can I see a healed example with similar lines or shading?",
                "How is the workspace prepared and which supplies are single-use?",
                "What aftercare instructions should I follow, and who can I contact afterwards?",
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-xs font-bold text-violet-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-2xl p-8">
            <h2 className="font-display mb-4 text-2xl font-bold text-white">
              Nearby communities
            </h2>
            <p className="leading-relaxed text-white/80">
              Our guides pair portfolio examples with practical questions for clients coming
              from Newmarket, Richmond Hill and other nearby communities.
            </p>
            <Link
              href="/locations"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-wider text-violet-300 transition hover:text-white"
            >
              Explore area guides →
            </Link>
          </section>

        </div>
      </div>
    </main>
  );
}
