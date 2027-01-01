import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("bradford");

export default function BradfordPage() {
  return (
    <LocationLandingPage
      slug="bradford"
      photos={[12, 34, 15, 11, 28, 24, 18, 3]}
      heading="What makes two tattoo estimates different?"
      question="Can I give a budget before choosing a design?"
      answer="You can mention a range in Canadian dollars. Ask which details could be simplified or spaced differently, and whether a different size would change the estimate."
    >
      <p>
        Compare the shaded petals of the wrist rose in photo 12 with the larger outlined
        flowers in photo 34. Size alone doesn’t tell you how much work is involved. Include
        the number of elements, the shading you like and where the piece would sit.
      </p>
      <p>
        When comparing estimates from tattoo shops in Bradford and Aurora, give each artist
        the same dimensions. Ask whether the estimate covers the whole project or a single
        sitting. Before you travel to Aurora, confirm how many visits may be
        needed and check <Link href="/faq#deposit">payment and rescheduling terms</Link>.
      </p>
    </LocationLandingPage>
  );
}
