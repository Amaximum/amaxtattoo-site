import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("aurora");

export default function AuroraPage() {
  return (
    <LocationLandingPage
      slug="aurora"
      photos={[1, 3, 12, 14, 16, 34, 39, 44]}
      heading="Plan your visit to our Aurora studio"
      question="Can I stop in to discuss my idea?"
      answer="Contact us first. Confirm the address, time and which artist you’ll meet before setting out. If you need step-free access or other arrangements, ask about them when planning the visit."
    >
      <p>
        Once you’ve explored our <Link href="/#services">tattoo services</Link>, use your
        consultation to decide what to keep simple and where to add detail.
        Compare the bold shadows in the owl in photo 1 with the open space around the stems
        in photo 3. Which effect would you want to see from across the room?
      </p>
      <p>
        For a new tattoo, bring a rough size and two possible placements. For a{" "}
        <Link href="/faq#cover-ups">cover-up</Link>, start with the piece you already have.
        If you have a colour palette in mind, describe it in your own words.
      </p>
      <p>
        There are two artists at AMAX Tattoo. Ask to see similar work by the artist you’re
        considering, including healed examples if available. Before starting, discuss their
        setup, the estimate and the aftercare instructions you’ll take home.
      </p>
    </LocationLandingPage>
  );
}
