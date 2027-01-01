import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("newmarket");

export default function NewmarketPage() {
  return (
    <LocationLandingPage
      slug="newmarket"
      photos={[39, 4, 9, 36, 3, 12, 28, 45]}
      heading="Your first tattoo: start with one detail"
      question="Do I need to pick an artist before coming from Newmarket?"
      answer="No. Choose a photo that shows the linework or colour you like. Include its number in your enquiry and ask which artist made it and when you could meet them in Aurora."
    >
      <p>
        A simple outline and a miniature scene ask different things of the same patch of skin.
        Look at the rays of the sun in photo 39, then the trees and cabin in photo 4.
        Choose the detail you would miss most if the design had to be simplified.
        For a fine line tattoo, compare the gaps between the leaves in photo 3 with the
        space you have in mind.
      </p>
      <p>
        Before leaving Newmarket, ask whether your first visit to Aurora would be a
        conversation or a tattoo session. Include a rough size, the part of your body you’re
        considering for your <Link href="/#custom-tattoos">custom tattoo</Link> and any
        questions about <Link href="/faq#pricing">the estimate</Link>.
      </p>
    </LocationLandingPage>
  );
}
