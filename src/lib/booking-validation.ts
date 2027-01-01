export const serviceTypes = [
  { value: "new-tattoos", label: "New tattoo" },
  { value: "cover-up-tattoos", label: "Cover-up" },
  { value: "colour-tattoos", label: "Colour tattoo" },
];

export const timeSlots = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
  "8:00 PM – 10:00 PM",
];

export const fieldLimits = { name: 100, email: 254, phone: 40, city: 120, details: 4000 };

const torontoDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayInToronto(now = new Date()) {
  return torontoDate.format(now);
}

export function isEmail(value: string) {
  return value.length <= fieldLimits.email &&
    /^[^\s@,;:<>"\\()[\]\p{Cc}]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/iu.test(value);
}

function isForm(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function invalid(error: string) {
  return { ok: false, error } as const;
}

export function validateBooking(value: unknown, now = new Date(), works: readonly { number: number }[] = []) {
  if (!isForm(value) || (value.website !== undefined && value.website !== "")) {
    return invalid("Check the form and try again.");
  }

  const { name, email, phone = "", city, details, serviceType, preferredDate = "", preferredTime = "", mobileRequested } = value;
  if (typeof name !== "string" || !name.trim() || name.length > fieldLimits.name || /\p{Cc}/u.test(name)) {
    return invalid("Enter your name.");
  }
  if (typeof email !== "string" || !isEmail(email.trim())) {
    return invalid("Enter a valid email address.");
  }
  if (typeof phone !== "string" || phone.length > fieldLimits.phone ||
      (phone.trim() && (!/^\+?[\d(). -]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))))) {
    return invalid("Enter a phone number with 7 to 15 digits or leave it blank.");
  }
  if (typeof city !== "string" || !city.trim() || city.length > fieldLimits.city || /\p{Cc}/u.test(city)) {
    return invalid("Enter your town or city.");
  }
  const service = serviceTypes.find(({ value }) => value === serviceType);
  if (!service) return invalid("Select a tattoo project type.");

  const { photoNumber = "" } = value;
  const reference = works.find((work) => String(work.number) === photoNumber);
  if (photoNumber !== "" && !reference) {
    return invalid("Choose a photo from the portfolio or remove the reference.");
  }

  if (typeof preferredDate !== "string" || typeof preferredTime !== "string") {
    return invalid("Check your preferred date and time.");
  }
  if (preferredDate) {
    const date = new Date(`${preferredDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== preferredDate || preferredDate < todayInToronto(now)) {
      return invalid("Select today or a future date, or leave the date blank.");
    }
  }
  if (preferredTime && !timeSlots.includes(preferredTime)) {
    return invalid("Select a listed time preference or leave it blank.");
  }
  if (mobileRequested !== undefined && mobileRequested !== "" && mobileRequested !== "yes" && mobileRequested !== false) {
    return invalid("Check your mobile service preference.");
  }
  if (typeof details !== "string" || !details.trim() || details.length > fieldLimits.details ||
      /\p{Cc}/u.test(details.replace(/[\t\r\n]/g, ""))) {
    return invalid("Describe your tattoo idea in up to 4,000 characters.");
  }
  return {
    ok: true,
    data: {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      service: service.label,
      photoNumber: reference?.number,
      preferredDate,
      preferredTime,
      mobileRequested: mobileRequested === "yes",
      details: details.trim().replace(/\r\n?/g, "\n"),
    },
  } as const;
}
