type TattooEvent =
  | "phone_click"
  | "email_click"
  | "instagram_click"
  | "portfolio_view"
  | "photo_select"
  | "consultation_click"
  | "form_start"
  | "form_error"
  | "generate_lead";

const container = "GTM-KMQKQZBJ";
const disableKey = "ga-disable-G-BRPQCSC31S";
export const consentKey = "amax-tattoo:analytics";
// Runs in <head> so a saved choice hides the server-rendered prompt before first paint without
// blocking the parser mid-body. Consent itself still requires readChoice and syncAnalytics.
export const consentPromptScript = `try {
  if (["allow", "decline"].includes(localStorage.getItem(${JSON.stringify(consentKey)}))) {
    document.documentElement.dataset.analyticsChoice = "saved";
  }
} catch (error) {
  if (!(error instanceof DOMException)) throw error;
  console.warn("Cookie choice could not be read before display.");
}`;
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

type ConsentCommand = ["consent", "default" | "update", typeof denied];
type SiteEvent = { event: TattooEvent | "page_view"; page_location: string; page_referrer: string };
type LayerItem = IArguments | SiteEvent | { event: "gtm.js"; "gtm.start": number };

declare global {
  interface Window {
    [disableKey]?: boolean;
    dataLayer?: LayerItem[];
    gtag?: (...command: ConsentCommand) => void;
  }
}

let currentPage = "";
let previousPage = "";
const receiptPrefix = "amax-tattoo:receipt:";
const checks = new Map<string, ReturnType<typeof setTimeout>>();
const counted = new Set<string>();
const delays = [2000, 5000, 15000, 30000, 60000, 120000, 300000, 900000];

export function analyticsAllowed() {
  return Boolean(currentPage) && !window[disableKey];
}

function consent(...command: ConsentCommand) {
  if (window.gtag) window.gtag(...command);
  // eslint-disable-next-line prefer-rest-params -- GTM distinguishes gtag's Arguments object from a normal array.
  else window.dataLayer?.push(arguments);
}

function emit(event: SiteEvent["event"]) {
  if (!analyticsAllowed() || !window.dataLayer) return false;
  try {
    window.dataLayer.push({ event, page_location: currentPage, page_referrer: previousPage });
    return true;
  } catch {
    console.warn("Tattoo event was not recorded.");
    return false;
  }
}

function saveCheck(key: string, expires: number | null) {
  try {
    if (!window.localStorage) return false;
    if (expires === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, String(expires));
    return true;
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    console.warn("Receipt tracking is limited to this open page.");
    return false;
  }
}

function reportLead(id: string) {
  if (counted.has(id)) return true;
  if (!emit("generate_lead")) return false;
  counted.add(id);
  return true;
}

function scheduleCheck(id: string, expires: number, stored: boolean, attempt = 0) {
  const key = receiptPrefix + id;
  const timer = setTimeout(async () => {
    if (!analyticsAllowed() || checks.get(id) !== timer) return;
    if (expires <= Date.now()) {
      checks.delete(id);
      saveCheck(key, null);
      return;
    }
    let received = false;
    try {
      // A unique query keeps this private, header-keyed check out of any shared CDN cache entry.
      const response = await fetch(`/api/booking?check=${crypto.randomUUID()}`, {
        method: "GET", cache: "no-store", credentials: "same-origin",
        headers: { "Idempotency-Key": id }, signal: AbortSignal.timeout(10000),
      });
      if (response.ok) {
        const body: unknown = await response.json();
        received = Boolean(body && typeof body === "object" && "received" in body && body.received === true);
      } else if (response.status === 404) {
        checks.delete(id);
        saveCheck(key, null);
        return;
      } else {
        console.warn("Receipt verification is temporarily unavailable.");
      }
    } catch (error) {
      if (!(error instanceof TypeError || error instanceof DOMException || error instanceof SyntaxError)) throw error;
      console.warn("Receipt check interrupted; the consultation will not be sent again.");
    }

    const settle = () => {
      if (checks.get(id) !== timer || !analyticsAllowed()) return;
      checks.delete(id);
      try {
        if (stored && window.localStorage.getItem(key) !== String(expires)) return;
      } catch (error) {
        if (!(error instanceof DOMException)) throw error;
        console.warn("Receipt storage is no longer accessible.");
        return;
      }
      if (Date.now() >= expires || (received && reportLead(id))) {
        saveCheck(key, null);
      } else if (attempt + 1 < delays.length) {
        scheduleCheck(id, expires, stored, attempt + 1);
      }
    };
    // Two open tabs may see the same confirmation. Only one consumes it.
    if (window.navigator?.locks) await window.navigator.locks.request(key, settle);
    else settle();
  }, delays[attempt]);
  checks.set(id, timer);
}

export function restoreChecks() {
  if (!analyticsAllowed()) return;
  try {
    for (const key of Object.keys(window.localStorage ?? {})) {
      if (!key.startsWith(receiptPrefix)) continue;
      const id = key.slice(receiptPrefix.length);
      const expires = Number(window.localStorage.getItem(key));
      if (!/^[a-f0-9-]{36}$/.test(id) || !Number.isFinite(expires) || expires <= Date.now()) {
        saveCheck(key, null);
      } else if (!checks.has(id)) {
        scheduleCheck(id, expires, true);
      }
    }
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    console.warn("Stored receipt checks are unavailable.");
  }
}

export function acceptedBooking(id: string, received: boolean) {
  if (!analyticsAllowed() || checks.has(id) || counted.has(id)) return;
  if (received && reportLead(id)) return;
  const expires = Date.now() + 24 * 60 * 60 * 1000;
  scheduleCheck(id, expires, saveCheck(receiptPrefix + id, expires));
}

export function syncAnalytics(allowed: boolean, page: string | null) {
  if (!allowed || !page) {
    if (!currentPage) return;
    for (const [id, timer] of checks) {
      clearTimeout(timer);
      if (!allowed) saveCheck(receiptPrefix + id, null);
    }
    checks.clear();
    counted.clear();
    if (!allowed) {
      try {
        for (const key of Object.keys(window.localStorage ?? {})) {
          if (key.startsWith(receiptPrefix)) saveCheck(key, null);
        }
      } catch (error) {
        if (!(error instanceof DOMException)) throw error;
        console.warn("Stored checks could not be cleared.");
      }
    }
    currentPage = previousPage = "";
    window[disableKey] = true;
    consent("consent", "update", denied);
    for (const cookie of ["_ga", "_ga_BRPQCSC31S"]) {
      for (const domain of ["", "; Domain=amaxtattoo.com"]) {
        document.cookie = `${cookie}=; Max-Age=0; Path=/; SameSite=Lax; Secure${domain}`;
      }
    }
    return;
  }
  if (currentPage === page) return;
  if (!currentPage) {
    window.dataLayer ??= [];
    window[disableKey] = false;
    const installed = document.getElementById("tattoo-gtm");
    if (!installed) consent("consent", "default", denied);
    consent("consent", "update", { ...denied, analytics_storage: "granted" });
    if (!installed) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = "tattoo-gtm";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = `https://www.googletagmanager.com/gtm.js?id=${container}`;
      script.onerror = () => console.warn("Tattoo analytics could not be loaded.");
      document.head.appendChild(script);
    }
  }
  previousPage = currentPage;
  currentPage = page;
  emit("page_view");
  restoreChecks();
}

export function trackTattooEvent(event: TattooEvent) {
  emit(event);
}
