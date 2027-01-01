const studioPhone = "+12898124560";

export const siteConfig = {
  brand: "AMAX Tattoo",
  domain: "https://www.amaxtattoo.com",
  telephone: studioPhone,
  phone: studioPhone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, "$1-$2-$3"),
  email: "tattooandmax@gmail.com",
  instagram: "https://www.instagram.com/amaxtattoo/",
  facebook: "https://www.facebook.com/profile.php?id=61584157747508",
  serviceArea: "Aurora, Ontario",
  title: "Tattoo Services in Aurora, Ontario",
  description:
    "Explore custom tattoos, cover-ups and colour work at our tattoo studio in Aurora, Ontario. Browse the AMAX Tattoo portfolio and request a consultation.",
  about:
    "We’re a team of two tattoo artists in Aurora, Ontario. Start with a piece in our portfolio or an idea of your own. Tell us what you’d like to keep, what you’d change and where you picture it.",
  bookingNote:
    "Share your idea, approximate size and placement. Ask about pricing and availability before you make plans to visit.",
  mobileService:
    "Our studio is in Aurora. If travel is difficult, ask what you can discuss by email first. A mobile or at-home appointment is not guaranteed.",
};

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/locations", label: "Locations" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const faqItems = [
  {
    id: "consultation",
    question: "What should I send for a tattoo consultation?",
    answer: "Tell us the subject, placement and approximate size. For example: “A 10 cm branch along my inner forearm, with space to add a second stem.” Choose a portfolio photo to include its number or describe what you like. You don’t need a finished drawing.",
  },
  {
    id: "pricing",
    question: "How do I get a tattoo quote?",
    answer: "Two designs of the same size can take different amounts of time. Tell us about the detail, shading and colour you have in mind. Ask for an estimate in Canadian dollars and what it includes.",
  },
  {
    id: "cover-ups",
    question: "Can I cover an existing tattoo?",
    answer: "Choose Cover-up and describe the existing ink, including its colours, size and placement. A darker or larger tattoo can limit the designs that will work. Ask how to share a photo privately before deciding on a design.",
  },
  {
    id: "booking",
    question: "Does the form book a time?",
    answer: "No. It sends a consultation request. Your preferred date and time are optional. Wait for the studio to confirm your appointment and location before travelling.",
  },
  {
    id: "style",
    question: "How do I choose an artist or a style?",
    answer: "Compare similar work in the portfolio. Look at the line weight, the space between details and how the design follows the body. If you like a particular piece, ask which of our two artists worked on it and whether they’re available.",
  },
  {
    id: "size",
    question: "How small can a detailed tattoo be?",
    answer: "Start with your ideal size in centimetres or inches. A fine line drawing with closely spaced details may need more room than a simple outline. Ask which details would still read clearly at the size you want.",
  },
  {
    id: "timing",
    question: "How long will my tattoo take?",
    answer: "Size, placement, colour and the amount of shading all matter. For a larger piece or sleeve, ask what can be done in one sitting and whether to plan for return visits.",
  },
  {
    id: "deposit",
    question: "Will I need a deposit?",
    answer: "The form doesn’t collect payment. Before agreeing to a date, check the deposit, payment and rescheduling terms with the studio.",
  },
  {
    id: "mobile",
    question: "Can I request a mobile tattoo appointment?",
    answer: siteConfig.mobileService + " Start with your town or city, not a home address.",
  },
  {
    id: "visit",
    question: "What should I check before visiting?",
    answer: "Confirm the address, arrival time, identification requirements and what to bring. Ask how the work area is prepared and about sterile, single-use needles. Ask for written aftercare instructions and who to contact with questions. Discuss medical concerns with a qualified health professional, not in the form.",
  },
];

export type ServiceLocation = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  // Legacy route data only; not evidence of a branch, distance or travel coverage.
  distanceKm: number;
  lat: number;
  lng: number;
};

export const serviceLocations: ServiceLocation[] = [
  {
    slug: "aurora",
    name: "Aurora",
    title: "Visit Our Aurora Tattoo Studio",
    intro: "Plan your visit to AMAX Tattoo in Aurora, Ontario. Find out how to confirm the studio address, what to bring and whether to expect a consultation or a session.",
    distanceKm: 0, lat: 44.0065, lng: -79.4504,
  },
  {
    slug: "newmarket",
    name: "Newmarket",
    title: "Tattoos near Newmarket | First Tattoo Guide",
    intro: "Comparing tattoo shops near Newmarket? See small designs, fine line details and questions to ask our Aurora artists before your first tattoo.",
    distanceKm: 6, lat: 44.0592, lng: -79.4613,
  },
  {
    slug: "richmond-hill",
    name: "Richmond Hill",
    title: "Choosing a Tattoo Studio near Richmond Hill",
    intro: "Comparing tattoo shops in Richmond Hill? See shaded and outline designs by our Aurora artists. Ask about a custom tattoo or a cover-up before you visit.",
    distanceKm: 12, lat: 43.8828, lng: -79.4403,
  },
  {
    slug: "whitchurch-stouffville",
    name: "Whitchurch-Stouffville",
    title: "Tattoos near Stouffville | Choosing an Artist",
    intro: "Looking for a tattoo artist near Whitchurch-Stouffville? Compare linework, shading and colour, then discuss a custom design with our studio in Aurora.",
    distanceKm: 18, lat: 43.9714, lng: -79.2483,
  },
  {
    slug: "king-city",
    name: "King City",
    title: "Tattoos near King City | Planning a Sleeve",
    intro: "Planning a tattoo sleeve from King City? See how designs wrap around an arm and discuss placement, scale and return visits with our Aurora studio.",
    distanceKm: 12, lat: 43.9292, lng: -79.5263,
  },
  {
    slug: "vaughan",
    name: "Vaughan",
    title: "Tattoos near Vaughan | Black and Grey Ideas",
    intro: "Compare black and grey tattoo examples before travelling from Vaughan to Aurora. Ask about contrast, realism and the space your design may need.",
    distanceKm: 22, lat: 43.8361, lng: -79.4983,
  },
  {
    slug: "nobleton",
    name: "Nobleton",
    title: "Small Custom Tattoos near Nobleton",
    intro: "Explore small tattoos and fine line references from our Aurora portfolio. Ask about the scale of your idea before making the trip from Nobleton.",
    distanceKm: 22, lat: 43.9258, lng: -79.6583,
  },
  {
    slug: "markham",
    name: "Markham",
    title: "Colour Tattoo Ideas near Markham",
    intro: "Considering a colour tattoo from Markham? Compare subtle accents and fuller colour in our portfolio, then discuss your palette with the Aurora studio.",
    distanceKm: 24, lat: 43.8561, lng: -79.337,
  },
  {
    slug: "east-gwillimbury",
    name: "East Gwillimbury",
    title: "Choosing a Tattoo Artist near East Gwillimbury",
    intro: "Planning a custom tattoo from East Gwillimbury? Turn a landscape or personal memory into a design brief and ask about a visit to Aurora.",
    distanceKm: 10, lat: 44.1402, lng: -79.4207,
  },
  {
    slug: "bradford",
    name: "Bradford West Gwillimbury",
    title: "Tattoos near Bradford | Comparing Quotes",
    intro: "Choosing a tattoo shop near Bradford West Gwillimbury? Compare size, detail and shading, then request an estimate from our Aurora studio.",
    distanceKm: 20, lat: 44.1165, lng: -79.56,
  },
  {
    slug: "gormley",
    name: "Gormley",
    title: "Tattoo Design and Placement near Gormley",
    intro: "Looking for a tattoo artist near Gormley? Compare placement options and ask our Aurora studio how a design might fit your arm, shoulder or back.",
    distanceKm: 11, lat: 43.8812, lng: -79.3065,
  },
];

export function getLocation(slug: string) {
  const location = serviceLocations.find((item) => item.slug === slug);
  if (!location) throw new Error(`Unknown location slug: ${slug}`);
  return location;
}
