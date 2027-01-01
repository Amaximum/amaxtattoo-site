import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("east-gwillimbury");

export default function EastGwillimburyPage() {
  return (
    <LocationLandingPage
      slug="east-gwillimbury"
      photos={[2, 29, 4, 16, 31, 19, 36, 45]}
      heading="A personal story in a landscape tattoo"
      question="What should I send from East Gwillimbury before a design discussion?"
      answer="Describe one scene rather than sending every reference. Pick a detail for the foreground and say which parts could change. Ask which images the artist would like you to bring to Aurora."
    >
      <p>
        A mountain view might mean a particular trip, but the small bicycle in photo 2 makes
        that scene personal. Photo 29 uses a moonlit sky to set the mood. Consider whether
        a single object, a silhouette or a broader setting tells your story best.
      </p>
      <p>
        Comparing local tattoo artists from East Gwillimbury? Ask to see another landscape
        by the same artist at a similar scale. Find out what they’d like to review
        for your <Link href="/#custom-tattoos">custom design</Link>{" "}
        before your <Link href="/locations/aurora">Aurora consultation</Link>. A short
        description, the approximate width and whether the image should wrap around a limb
        are more useful than a long list of unrelated ideas.
      </p>
    </LocationLandingPage>
  );
}
