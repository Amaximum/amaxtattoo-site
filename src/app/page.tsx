import Image from "next/image";
import Link from "next/link";
import { BookingForm, ConsultationPage } from "@/components/booking-form";
import { BookingLink } from "@/components/booking-navigation";
import { CoverageMap } from "@/components/coverage-map";
import { PortfolioCarousel } from "@/components/portfolio-carousel";
import { StudioHighlights } from "@/components/studio-highlights";
import { StudioPhone } from "@/components/studio-phone";
import { portfolio, portfolioPhoto } from "@/content/portfolio";
import { serviceLocations, siteConfig } from "@/content/site-content";
import { getPageMetadata } from "@/lib/location-metadata";

export const metadata = getPageMetadata("/", siteConfig.title, siteConfig.description);

const projects = [
  {
    id: "custom-tattoos",
    label: "Custom tattoos",
    desc: "Start with a subject, a placement and a rough size. A few words about the lines or shading you like can help an artist understand your idea.",
    link: "Plan a custom design",
    href: "/faq#consultation",
    photo: 1,
  },
  {
    id: "cover-up-tattoos",
    label: "Cover-up tattoos",
    desc: "Tell us what you want to change and what you’d like to keep. The size, shape and darkness of the existing ink affect your options.",
    link: "What to ask about a cover-up",
    href: "/faq#cover-ups",
    photo: 2,
  },
  {
    id: "colour-tattoos",
    label: "Colour tattoos",
    desc: "A single accent and a full palette give a design very different moods. Compare the photos below and tell us which colours catch your eye.",
    link: "Compare examples",
    href: "#portfolio",
    photo: 3,
  },
];

const studioQuestions = [
  {
    question: "What tattoo services does AMAX Tattoo offer?",
    answer: "Our Aurora tattoo studio takes enquiries for new tattoos, cover-ups and colour work. For a custom design, tell us the subject, where it will go and which details matter to you.",
  },
  {
    question: "Can I request the artist behind a portfolio photo?",
    answer: "Yes. Select the photo and mention that you’d like to work with the artist who made it. We can discuss their availability and how to adapt the idea for you.",
  },
  {
    question: "What affects the price of a custom tattoo?",
    answer: "Size is only part of the estimate. A small portrait with detailed shading can take longer than a larger outline. Share your dimensions and a reference to ask for a quote in Canadian dollars.",
  },
  {
    question: "What happens after I request a consultation?",
    answer: "Your request goes to the studio for review. It doesn’t reserve a time. Confirm the design, estimate and appointment details with the studio before making plans.",
  },
];

export default function Home() {
  const studio = { "@id": `${siteConfig.domain}/#studio` };
  return (
    <ConsultationPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", name: siteConfig.brand, url: siteConfig.domain, publisher: studio },
          {
            "@type": "Service",
            name: "Tattoo consultation",
            url: `${siteConfig.domain}/#booking`,
            provider: studio,
            description: siteConfig.bookingNote,
          },
          {
            "@type": "ImageGallery",
            "@id": `${siteConfig.domain}/#portfolio`,
            name: "AMAX Tattoo portfolio",
            about: studio,
            hasPart: portfolio.map((photo) => ({
              "@type": "ImageObject",
              contentUrl: new URL(photo.src, siteConfig.domain).href,
              caption: photo.alt,
            })),
          },
        ],
      }) }} />
      <section className="hero-mesh">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 text-center sm:px-6 sm:py-16 md:grid-cols-[1.25fr_1fr] md:text-left lg:gap-14 lg:px-8 lg:py-20">
          <div>
            <p className="eyebrow">Aurora, Ontario · Two tattoo artists</p>
            <h1 className="font-display mt-4 text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-7xl">
              {siteConfig.brand}{" "}
              <span className="gradient-text block italic">Studio</span>
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/90 md:mx-0">
              Explore <a href="#services" className="text-violet-200 underline underline-offset-4">custom tattoos, cover-ups and colour work</a>.
              Start with a piece you like, then tell us what you’d change to make it your own.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 max-[390px]:[&_a]:px-3 md:justify-start">
              <a href="#portfolio" className="primary-cta">View portfolio</a>
              <BookingLink source="home" className="secondary-cta">Request a consultation</BookingLink>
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
        <h2 className="section-title">Tattoo <span className="gradient-text italic">services</span></h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-white/80">
          When comparing tattoo shops in Aurora, look for work close to the size and placement
          you have in mind. Not sure which tattoo service to ask about? Start with the part of
          your idea that matters most.
        </p>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <article id={project.id} key={project.id} className="group relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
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
              a design follows the shoulder. Open a photo for a closer look. Choose “Request a
              Similar Tattoo” to include its number in your consultation request.
            </p>
          </div>
          <PortfolioCarousel items={portfolio} />
        </div>
      </section>

      <div className="section-divider" />
      <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <p className="eyebrow">About AMAX</p>
          <h2 className="section-title">Choosing your <span className="gradient-text italic">tattoo artist</span></h2>
          <p className="mt-6 leading-relaxed text-white/80">
            Our two tattoo artists work in one Aurora studio. To find the right fit, compare a
            piece at the size you want with one on a similar part of the body. Tell us which
            lines, colours or shading you’d like to explore with the artist.
          </p>
          <Link href="/about" className="mt-5 inline-flex min-h-11 items-center font-semibold text-violet-300 hover:text-white">
            More about the studio →
          </Link>
        </div>
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">Questions worth asking</h3>
          <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-white/80 marker:text-violet-300">
            <li>Which artist has worked on similar designs?</li>
            <li>Can I see a healed example at the size I’m considering?</li>
            <li>How would the design change in black and grey rather than colour?</li>
            <li>How do you prepare the work area, and what aftercare will I need?</li>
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
            <p className="eyebrow">Tell us about your idea</p>
            <h2 className="section-title">Request a <span className="gradient-text italic">tattoo consultation</span></h2>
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
          <h2 className="section-title mb-9 text-center">Questions about AMAX Tattoo</h2>
          <div className="grid gap-4">
            {studioQuestions.map((item) => (
              <article key={item.question} className="glass glass-hover rounded-2xl p-6">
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
        <p className="eyebrow">One studio in Aurora, Ontario</p>
        <h2 className="section-title">Areas we serve</h2>
        <p className="mt-4 mb-8 max-w-2xl leading-relaxed text-white/75">
          <Link href="/locations/aurora" className="text-violet-300 underline">Plan a visit to our Aurora studio</Link>.
          {" "}Coming from Newmarket, Richmond Hill or Whitchurch-Stouffville?{" "}
          <Link href="/locations" className="text-violet-300 underline">Browse all community guides</Link>{" "}
          for examples and questions to ask before you travel.
        </p>
        <CoverageMap locations={serviceLocations.map(({ name, slug }) => ({ name, slug }))} />
      </section>
    </ConsultationPage>
  );
}
