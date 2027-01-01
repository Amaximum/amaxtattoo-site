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
      question="Is a reference photo enough for a portrait?"
      answer="It’s a starting point. Choose a clear view with a distinct light source. Ask what would be lost at your preferred size and how to share the reference privately."
    >
      <p>
        Look at the soft changes in tone around the face in photo 8 and the sharp separation
        between feathers in photo 30. Both use a limited palette, but the edges and areas of
        untouched skin give each a different feel.
      </p>
      <p>
        If you’re comparing tattoo artists in Vaughan and Aurora for a realism piece, ask to
        see similar subjects at the scale you want. For your tattoo consultation, decide whether it’s the expression,
        texture or overall silhouette you most want to capture. See{" "}
        <Link href="/faq#style">how to choose an artist</Link>.
      </p>
    </LocationLandingPage>
  );
}
