import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("richmond-hill");

export default function RichmondHillPage() {
  return (
    <LocationLandingPage
      slug="richmond-hill"
      photos={[15, 34, 24, 18, 11, 29, 33, 14]}
      heading="How to compare a Richmond Hill tattoo shop with our studio"
      question="Can I discuss a cover-up before driving from Richmond Hill?"
      answer="Ask how to share a current photo privately and whether the artist needs to see the ink in person. Not every line can be hidden. The examples below show shading, not before-and-after results."
    >
      <p>
        If you’re looking for a tattoo shop near Richmond Hill, go beyond the list of tattoo
        services. Ask to see work at a similar size on the same part of the body.
        The darker petals in photo 15 and the open outlines in
        photo 34 show two ways a floral design can read. Which balance of shading and fine lines
        would you want at your preferred size?
      </p>
      <p>
        Select a photo below and ask <Link href="/about">which of our two artists</Link> has
        done similar work. Before leaving Richmond Hill, check what the artist can estimate by
        email and whether the first visit to Aurora is for a consultation or a session.
      </p>
      <p>
        For a <Link href="/#cover-up-tattoos">tattoo cover-up</Link>, include the length and
        width of the existing ink. Explain which lines you would keep and what you want to
        change. A solid dark area may <Link href="/faq#cover-ups">limit your options</Link> for a fine line design.
      </p>
    </LocationLandingPage>
  );
}
