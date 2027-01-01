import Link from "next/link";
import { LocationLandingPage } from "@/components/location-landing-page";
import { getLocationMetadata } from "@/lib/location-metadata";

export const metadata = getLocationMetadata("aurora");

export default function AuroraPage() {
  return (
    <LocationLandingPage
      slug="aurora"
      photos={[1, 3, 12, 14, 16, 34, 39, 44]}
      heading="Before you visit the studio"
      question="Can I stop by the Aurora studio to discuss my idea?"
      answer="Contact us first to agree on a time and confirm which artist you’ll meet. If you need step-free access or other arrangements, ask about them before you travel."
    >
      <h3 className="font-semibold text-white">Where should I go for my appointment?</h3>
      <p>
        Visit AMAX Tattoo in Aurora, Ontario, for a consultation about our <Link href="/#services">tattoo services</Link>.
        Confirm the street address, entrance and arrival time directly with us.
        The <Link href="/#locations">area map</Link> shows the town, not the studio entrance.
        Ask about parking or drop-off directions if you need them.
      </p>
      <h3 className="font-semibold text-white">Will I get tattooed on my first visit?</h3>
      <p>
        Not necessarily. Check whether your visit is for a design discussion or a tattoo
        session, how much time to allow and whether you’ll need to return. A preferred
        date on the form isn’t a confirmed appointment.
      </p>
      <h3 className="font-semibold text-white">What should I bring to the consultation?</h3>
      <p>
        Ask what identification you’ll need. For a <Link href="/#custom-tattoos">custom tattoo</Link>,
        bring rough dimensions, a placement idea and a <a href="#portfolio">photo number</a>.
        For a <Link href="/faq#cover-ups">cover-up</Link>, ask how to share a current photo
        privately before you come in. Discuss the estimate and aftercare with your artist.
      </p>
    </LocationLandingPage>
  );
}
