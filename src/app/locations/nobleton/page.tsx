import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("nobleton");

export default function NobletonPage() {
  return (
    <LocationLandingPage
      slug="nobleton"
      photos={[39, 3, 4, 6, 9, 40, 41, 36]}
      heading="How much detail fits in a small tattoo?"
      question="What’s a useful size reference?"
      answer="Measure a paper outline against the area you have in mind. Include both dimensions and the units. A photo on a screen doesn’t show the tattoo’s actual size."
    >
      <p>
        The rising sun in photo 39 uses a few well-spaced lines. The tiny scene in photo 4
        uses colour and several shapes. For a minimalist tattoo, choose which lines need to
        stay distinct and which could be combined.
      </p>
      <p>
        Coming from Nobleton with a fine line idea? Before arranging a trip to Aurora, send
        your <Link href="/faq#size">preferred dimensions</Link> and the largest size you’d
        consider. Let the artist know if keeping the design small matters more than including
        every detail.
      </p>
    </LocationLandingPage>
  );
}
