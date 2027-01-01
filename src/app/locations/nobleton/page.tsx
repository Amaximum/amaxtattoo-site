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
      question="How can I check the size at home in Nobleton?"
      answer="Cut a paper outline and hold it against the placement. Measure its width and height, note the units and bring the outline to Aurora. A photo on a screen doesn’t show the actual size."
    >
      <p>
        The rising sun in photo 39 uses a few well-spaced lines. The tiny scene in photo 4
        uses colour and several shapes. For a minimalist tattoo, choose which lines need to
        stay distinct and which could be combined. Use that list when comparing{" "}
        <Link href="/#custom-tattoos">custom tattoo services</Link>.
      </p>
      <p>
        Coming from Nobleton with a fine line idea? Before arranging a trip to Aurora, send
        your <Link href="/faq#size">preferred dimensions</Link> and the largest size you’d
        consider. Let the artist know if keeping the design small matters more than including
        every detail.
      </p>
      <p>
        For example: “I like the winter scene in photo 4, but I have about 4 cm of space
        above my wrist. Could we keep the cabin and simplify the trees?” That gives the
        artist a specific detail to work around, not just a request for something small.
      </p>
    </LocationLandingPage>
  );
}
