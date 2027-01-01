import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("markham");

export default function MarkhamPage() {
  return (
    <LocationLandingPage
      slug="markham"
      photos={[14, 36, 16, 18, 19, 25, 28, 44]}
      heading="A colour accent or a full palette?"
      question="Can I ask for a different colour combination?"
      answer="Yes. Describe the colours you would keep, any you would avoid and the mood you’re after. Screen brightness and lighting can change how ink appears in a photograph."
    >
      <p>
        Photo 14 draws attention to an orange butterfly against a shaded rose. In photo 36,
        several bright colours describe the movement of a hummingbird. Use the comparison
        to decide whether colour should lead the design or highlight just one detail.
      </p>
      <p>
        When contacting us from Markham, include any neighbouring tattoos you want the
        palette to complement. Ask which of our two Aurora artists has comparable work and
        whether colour changes <Link href="/faq#pricing">the project estimate</Link>.
      </p>
    </LocationLandingPage>
  );
}
