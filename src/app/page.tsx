import Image from "next/image";
import Link from "next/link";
import { BookingForm, ConsultationPage } from "@/components/booking-form";
import { CoverageMap } from "@/components/coverage-map";
import { StudioHighlights } from "@/components/location-landing-page";
import { PortfolioCarousel } from "@/components/portfolio-carousel";
import { StudioPhone } from "@/components/studio-phone";
import { portfolio, portfolioPhoto } from "@/content/portfolio";
import { faqItems, serviceLocations, siteConfig } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata("/", siteConfig.title, siteConfig.description);

const projects = [
  {
    label: "New tattoos",
    desc: "Start with a subject, a placement and a rough size. A few words about the lines or shading you like can help an artist understand your idea.",
    link: "Plan a custom design",
    href: "/faq#consultation",
    photo: 1,
  },
  {
    label: "Cover-up tattoos",
    desc: "Tell us what you want to change and what you’d like to keep. The size, shape and darkness of the existing ink affect your options.",
    link: "What to ask about a cover-up",
    href: "/faq#cover-ups",
    photo: 2,
  },
  {
    label: "Colour tattoos",
    desc: "A single accent and a full palette give a design very different moods. Compare the photos below and tell us which colours catch your eye.",
    link: "Compare examples",
    href: "#portfolio",
    photo: 3,
  },
];

export default function Home() {
  return (
    <ConsultationPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "@id": `${siteConfig.domain}/#portfolio`,
        name: "AMAX Tattoo portfolio",
        about: { "@id": `${siteConfig.domain}/#studio` },
        hasPart: portfolio.map((photo) => ({
          "@type": "ImageObject",
          contentUrl: new URL(photo.src, siteConfig.domain).href,
          caption: photo.alt,
        })),
      }) }} />
      <section className="hero-mesh">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 text-center sm:px-6 sm:py-16 md:grid-cols-[1.25fr_1fr] md:text-left lg:gap-14 lg:px-8 lg:py-20">
          <div>
            <p className="eyebrow">AMAX Tattoo · Two artists</p>
            <h1 className="font-display mt-4 text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-7xl">
              Tattoo studio in{" "}
              <span className="gradient-text block italic">Aurora, Ontario</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/90 md:mx-0">
              Start with a piece you like. Explore our two artists’ work, then tell us how you’d
              make the design your own.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a href="#portfolio" className="primary-cta">View portfolio</a>
              <a href="#booking" className="secondary-cta">Request a consultation</a>
            </div>
          </div>
          <Image
            src={portfolioPhoto(45).src}
            alt={portfolioPhoto(45).alt}
            width={2048}
            height={2048}
            preload
            fetchPriority="high"
            decoding="sync"
            sizes="(min-width: 1152px) 460px, (min-width: 768px) 41vw, (min-width: 480px) 440px, 92vw"
            className="mx-auto h-auto w-full max-w-[440px] rounded-3xl shadow-2xl shadow-black/40 md:max-w-none"
          />
        </div>
      </section>

      <StudioHighlights />

      <section id="services" className="sec-dark mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="eyebrow">Your project</p>
        <h2 className="section-title">Tattoo services in <span className="gradient-text italic">Aurora</span></h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-white/80">
          When comparing tattoo shops in Aurora, look for work close to the size and placement
          you have in mind. Not sure which tattoo service to ask about? Start with the part of
          your idea that matters most.
        </p>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.label} className="group relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
              <Image src={portfolioPhoto(project.photo).src} alt="" fill fetchPriority="low" sizes="(max-width: 767px) 92vw, 350px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#08061a]/80 to-[#03020a]/95" />
              <div className="relative flex h-full flex-col">
                <span aria-hidden="true" className="font-display text-4xl font-bold text-violet-200">0{index + 1}</span>
                <h3 className="font-display mt-5 text-2xl font-bold text-white">{project.label}</h3>
                <p className="mt-3 mb-6 leading-relaxed text-white/90">{project.desc}</p>
                <Link href={project.href} className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-violet-200 underline underline-offset-4 hover:text-white">
                  {project.link}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="section-divider" />
      <section id="portfolio" className="sec-mid py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9">
            <p className="eyebrow">Explore our work</p>
            <h2 className="section-title">Tattoo portfolio</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
              Look closely at the spacing in a floral outline, the contrast in a portrait or the way
              a design follows the shoulder. Open a photo for a closer look or select it as a
              reference for a new design.
            </p>
          </div>
          <PortfolioCarousel items={portfolio} />
        </div>
      </section>

      <div className="section-divider" />
      <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <p className="eyebrow">About AMAX</p>
          <h2 className="section-title">Choosing your <span className="gradient-text italic">artist</span></h2>
          <p className="mt-6 leading-relaxed text-white/80">{siteConfig.about}</p>
          <Link href="/about" className="mt-5 inline-flex min-h-11 items-center font-semibold text-violet-300 hover:text-white">
            More about the studio →
          </Link>
        </div>
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">Questions worth asking</h3>
          <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-white/80 marker:text-violet-300">
            <li>Which artist has worked on similar designs?</li>
            <li>Can I see an example at the size I’m considering?</li>
            <li>How would the design change in black and grey rather than colour?</li>
            <li>What should I know about preparation and aftercare?</li>
          </ul>
        </div>
      </section>

      <section className="sec-mid py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center">From idea to appointment</h2>
          <ol className="mt-9 grid gap-5 sm:grid-cols-3">
            {[
              "Share your idea and what matters most to you about the design.",
              "Discuss the artist, size, placement and an estimate for your piece.",
              "Confirm the location and time with the studio before you visit.",
            ].map((step, i) => (
              <li className="glass glass-hover rounded-2xl p-6" key={step}>
                <span className="eyebrow">Step {i + 1}</span>
                <p className="mt-3 leading-relaxed text-white/80">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="booking" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-20">
        <div className="glass grid gap-7 rounded-3xl p-5 sm:p-9 lg:grid-cols-2 lg:gap-14 lg:p-12">
          <div>
            <p className="eyebrow">Consultations</p>
            <h2 className="section-title">Tell us about <span className="gradient-text italic">your tattoo</span></h2>
            <p className="mt-5 leading-relaxed text-white/80">{siteConfig.bookingNote}</p>
            <div className="mt-5 flex flex-col items-start border-t border-white/15 pt-4 text-violet-200">
              <a className="py-2 hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <StudioPhone />
            </div>
          </div>
          <BookingForm />
        </div>
      </section>

      <section id="faq" className="sec-mid py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-9 text-center">Tattoo questions</h2>
          <div className="grid gap-4">
            {faqItems.slice(0, 4).map((item) => (
              <article key={item.id} className="glass glass-hover rounded-2xl p-6">
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{item.answer}</p>
              </article>
            ))}
          </div>
          <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center font-semibold text-violet-300 hover:text-white">
            Read all tattoo FAQs →
          </Link>
        </div>
      </section>

      <section id="locations" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="eyebrow">Aurora and nearby communities</p>
        <h2 className="section-title">Visiting the studio</h2>
        <p className="mt-4 mb-8 max-w-2xl leading-relaxed text-white/75">
          <Link href="/locations/aurora" className="text-violet-300 underline">Plan your Aurora consultation</Link>.
          {" "}Choose your community for guidance before travelling, or{" "}
          <Link href="/locations" className="text-violet-300 underline">see all area guides</Link>.
        </p>
        <CoverageMap locations={serviceLocations.map(({ name, slug }) => ({ name, slug }))} />
      </section>
    </ConsultationPage>
  );
}
