import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("whitchurch-stouffville");

export default function WhitchurchStouffvillePage() {
  return (
    <LocationLandingPage
      slug="whitchurch-stouffville"
      photos={[11, 28, 6, 12, 13, 14, 18, 34, 9, 30]}
      heading="Choose a tattoo artist by the details in their work"
      question="What if I only know the flower I want?"
      answer="Start with its name, a feature you love and whether you imagine an outline, shading or colour. Keep a reference handy and ask the artist how to share it after you’ve made contact."
    >
      <p>
        When you’re comparing tattoo shops near Stouffville, look beyond the subject. Follow
        the edge of the band in photo 9 or the shading between feathers in photo 30. Ask{" "}
        <Link href="/about">which artist</Link> has made a similar piece and whether you
        can see a healed example at the size you’re considering.
      </p>
      <p>
        For a fine line tattoo, notice the space between blossoms on the slender branch in
        photo 11. A stem can guide the eye along an arm. Compare that with the larger petals
        on the upper back in photo 28, where a single bloom holds the centre of the design.
      </p>
      <p>
        Planning a trip from Whitchurch-Stouffville? Tell us if the piece should stand alone
        or join existing work. Include the space available and ask about{" "}
        <Link href="/faq#size">the smallest workable size</Link> before planning your visit to Aurora.
      </p>
    </LocationLandingPage>
  );
}
