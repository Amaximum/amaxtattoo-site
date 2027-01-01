import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("gormley");

export default function GormleyPage() {
  return (
    <LocationLandingPage
      slug="gormley"
      photos={[45, 38, 44, 41, 9, 13, 23, 30]}
      heading="Choosing the placement before the final drawing"
      question="What if I’m torn between two placements?"
      answer="Name both spots and describe what you want to see when you look down or in a mirror. The direction of a bird, face or line of lettering can change the way a piece reads."
    >
      <p>
        The bird in photo 45 follows the collarbone, while the ornament in photo 38 is
        balanced across the back. A long curved design like the snake in photo 41 needs
        a different kind of space. Consider how much of the piece you want visible at once.
      </p>
      <p>
        For an enquiry from Gormley, tell us whether the tattoo should sit above a cuff,
        below a neckline or alongside another piece. Ask what can be discussed by email
        before <Link href="/locations/aurora">visiting Aurora</Link> to compare placements.
      </p>
    </LocationLandingPage>
  );
}
