import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("richmond-hill");

export default function RichmondHillPage() {
  return (
    <LocationLandingPage
      slug="richmond-hill"
      photos={[15, 34, 24, 18, 11, 29, 33, 14]}
      heading="How to compare studios before making the trip"
      question="Will a cover-up hide every line?"
      answer="That depends on the existing ink and the new design. The photos below show different ways of using light and dark, not promised cover-up results or before-and-after pairs."
    >
      <p>
        If you’re looking for a tattoo shop near Richmond Hill, compare examples on the same
        part of the body as your idea. The darker petals in photo 15 and the open outlines in
        photo 34 show two ways a floral design can read. Which balance of shading and fine lines
        would you want at your preferred size?
      </p>
      <p>
        Select a photo below and ask <Link href="/about">which of our two artists</Link> has
        done similar work. Before leaving Richmond Hill, check what the artist can estimate by
        email and whether the first visit to Aurora is for a consultation or a session.
      </p>
      <p>
        For a <Link href="/faq#cover-ups">tattoo cover-up enquiry</Link>, include the length and
        width of the existing ink. Explain which lines you would keep and what you want to
        change. A solid dark area may leave less room for a fine line design.
      </p>
    </LocationLandingPage>
  );
}
