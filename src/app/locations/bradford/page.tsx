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
      question="What should I include when asking for a quote from Bradford?"
      answer="Give a size, placement and budget range in Canadian dollars. Ask what a simpler version would cost and whether the estimate would cover all the visits you’d need in Aurora."
    >
      <p>
        Compare the shaded petals of the wrist rose in photo 12 with the larger outlined
        flowers in photo 34. Size alone doesn’t tell you how much work a{" "}
        <Link href="/#custom-tattoos">custom tattoo</Link> involves. Include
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
