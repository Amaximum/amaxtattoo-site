export type Season = "winter" | "spring" | "summer" | "autumn";
export type Holiday = "christmas" | "newyear" | "halloween";
export type SeasonalTheme = { season: Season; holiday: Holiday | null };

const zone = "America/Toronto";

export function torontoDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" })
    .formatToParts(date);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { year: value("year"), month: value("month"), day: value("day") };
}

// Astronomical seasons as observed in Ontario, rounded to the usual calendar days.
export function seasonOf(month: number, day: number): Season {
  const md = month * 100 + day;
  if (md >= 1221 || md <= 319) return "winter";
  if (md <= 620) return "spring";
  if (md <= 921) return "summer";
  return "autumn";
}

// Holiday decorations run for a limited window and then revert to the plain season.
export function holidayOf(month: number, day: number): Holiday | null {
  const md = month * 100 + day;
  if (md >= 1225 || md <= 106) return "newyear";
  if (md >= 1115) return "christmas";
  if (md >= 1017 && md <= 1031) return "halloween";
  return null;
}

export function seasonalTheme(date = new Date()): SeasonalTheme {
  const { month, day } = torontoDate(date);
  return { season: seasonOf(month, day), holiday: holidayOf(month, day) };
}

// The visitor's pause choice, shared by every seasonal toggle and the scene.
export const motionKey = "amax-tattoo:seasonal-motion";
let temporary: boolean | null = null;

export function motionPaused() {
  if (temporary !== null) return temporary;
  try {
    return localStorage.getItem(motionKey) === "paused";
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    return false;
  }
}

export function setMotionPaused(paused: boolean) {
  try {
    if (paused) localStorage.setItem(motionKey, "paused");
    else localStorage.removeItem(motionKey);
    temporary = null;
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    temporary = paused;
  }
  window.dispatchEvent(new Event(motionKey));
}

export function subscribeMotion(update: () => void) {
  window.addEventListener(motionKey, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(motionKey, update);
    window.removeEventListener("storage", update);
  };
}
