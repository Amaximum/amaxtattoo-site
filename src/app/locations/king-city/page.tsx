import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("king-city");

export default function KingCityPage() {
  return (
    <LocationLandingPage
      slug="king-city"
      photos={[37, 16, 27, 30, 1, 9, 23, 44]}
      heading="Planning a sleeve around existing work"
      question="How many trips from King City should I plan for a sleeve?"
      answer="There’s no fixed number. Tell the artist which section you want first and where the sleeve might end. Ask which edges to leave open and how to space return visits to Aurora."
    >
      <p>
        Think about the view from the front, side and back of your arm. The bands in photo 37
        follow the curve of the shoulder, while the scene in photo 16 has one main focal point.
        Which approach suits your idea for a <Link href="/#custom-tattoos">custom half or full sleeve</Link>?
      </p>
      <p>
        If you’ll travel from King City, ask what can be planned before you come in and whether
        to allow for <Link href="/faq#timing">more than one visit</Link>. Mention existing
        tattoos, gaps you want to preserve and how far towards the wrist you’d like the design to go.
      </p>
    </LocationLandingPage>
  );
}
