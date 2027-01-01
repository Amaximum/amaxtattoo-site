import Link from "next/link";
import { BookingLink } from "@/components/booking-navigation";
import { faqItems } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata(
  "/faq",
  "Tattoo FAQ: Quotes, Cover-Ups & Appointments",
  "Find out how to request a tattoo quote, plan a cover-up, discuss fine line designs and prepare for an appointment at AMAX Tattoo in Aurora.",
);

export default function FAQPage() {
  return (
    <main id="main" className="hero-mesh min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="eyebrow">AMAX Tattoo · Aurora</p>
          <h1 className="font-display mt-3 text-5xl font-bold text-white sm:text-7xl">Tattoo FAQ</h1>
          <p className="mt-5 max-w-xl leading-relaxed text-white/80">
            Bring questions, not a perfect plan. Start with{" "}
            <a href="#pricing" className="text-violet-300 underline">pricing</a>,{" "}
            <a href="#cover-ups" className="text-violet-300 underline">cover-ups</a> or{" "}
            <a href="#visit" className="text-violet-300 underline">planning your visit</a>.
          </p>
          <BookingLink source="faq" href="/contact#booking" className="mt-3 inline-flex min-h-11 items-center font-semibold text-violet-300 underline underline-offset-4">
            Ask about your own design
          </BookingLink>
        </header>
        <div className="grid gap-4">
          {faqItems.map((item) => (
            <article id={item.id} key={item.id} className="glass glass-hover rounded-2xl p-6 sm:p-7">
              <h2 className="text-lg font-semibold text-white">{item.question}</h2>
              <p className="mt-3 leading-relaxed text-white/80">{item.answer}</p>
              {item.id === "consultation" && (
                <Link href="/#services" className="mt-3 inline-flex min-h-11 items-center text-violet-300 underline">Compare tattoo services</Link>
              )}
              {item.id === "cover-ups" && (
                <p className="mt-3 leading-relaxed text-white/80">
                  A cover-up might incorporate a line from the original piece or extend past its edges.
                  Think about how flexible you are with size, orientation and darker areas. Complete
                  concealment isn’t always possible.
                </p>
              )}
              {item.id === "style" && (
                <p className="mt-3 leading-relaxed text-white/80">
                  <Link href="/#portfolio" className="text-violet-300 underline">Compare portfolio photos</Link>{" "}
                  or explore <Link href="/locations/markham" className="text-violet-300 underline">colour accents and full palettes</Link>.
                </p>
              )}
              {item.id === "size" && (
                <p className="mt-3 leading-relaxed text-white/80">
                  See how to <Link href="/locations/nobleton" className="text-violet-300 underline">measure a small design</Link>{" "}
                  and <Link href="/locations/gormley" className="text-violet-300 underline">compare two placements</Link> before deciding.
                </p>
              )}
              {item.id === "visit" && (
                <p className="mt-3 leading-relaxed text-white/80">
                  <Link href="/locations/aurora" className="text-violet-300 underline">Plan your Aurora visit</Link>.{" "}
                  For public inspection information about personal service settings, see{" "}
                  <a href="https://www.york.ca/health/inspections-investigations-and-monitoring/yorksafe-inspection-program/yorksafe-inspection" className="text-violet-300 underline" rel="noreferrer">
                    York Region’s YorkSafe inspection reports
                  </a>.
                </p>
              )}
            </article>
          ))}
        </div>
        <Link href="/contact" className="secondary-cta mt-9">Contact the studio</Link>
      </div>
    </main>
  );
}
