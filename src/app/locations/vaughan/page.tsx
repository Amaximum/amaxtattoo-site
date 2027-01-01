import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("vaughan");

export default function VaughanPage() {
  return (
    <LocationLandingPage
      slug="vaughan"
      photos={[8, 30, 27, 1, 20, 31, 12, 33]}
      heading="Compare black and grey shading"
      question="Which portrait reference should I prepare before travelling from Vaughan?"
      answer="Choose a clear photo with one main light source. Ask how to share it privately and which details would remain visible at your preferred size before you make the trip to Aurora."
    >
      <p>
        Look at the soft changes in tone around the face in photo 8 and the sharp separation
        between feathers in photo 30. Both use a limited palette, but the edges and areas of
        untouched skin give each a different feel.
      </p>
      <p>
        If you’re comparing tattoo artists in Vaughan and Aurora for a realism piece, ask to
        see similar subjects at the scale you want for your <Link href="/#custom-tattoos">custom portrait</Link>.
        For your tattoo consultation, decide whether it’s the expression,
        texture or overall silhouette you most want to capture. See{" "}
        <Link href="/faq#style">how to choose an artist</Link>.
      </p>
    </LocationLandingPage>
  );
}
