"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { mainNav, serviceLocations, siteConfig } from "@/content/site-content";
import { restoreChecks, syncAnalytics } from "@/lib/analytics";

const key = "amax-tattoo:analytics";
// Hide only the server-rendered prompt before first paint. Consent still requires readChoice and syncAnalytics.
const restorePrompt = `try {
  if (["allow", "decline"].includes(localStorage.getItem(${JSON.stringify(key)}))) {
    document.currentScript.parentElement.hidden = true;
  }
} catch (error) {
  if (!(error instanceof DOMException)) throw error;
  console.warn("Cookie choice could not be read before display.");
}`;
type Choice = "allow" | "decline";
let temporary: Choice | null = null;

const paths = new Set([
  ...mainNav.map(({ href }) => href),
  ...serviceLocations.map(({ slug }) => `/locations/${slug}`),
  "/thank-you",
]);

function subscribe(update: () => void) {
  window.addEventListener(key, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", update);
  };
}

function readChoice() {
  if (temporary) return temporary;
  try {
    const choice = localStorage.getItem(key);
    return choice === "allow" || choice === "decline" ? choice : null;
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    return null;
  }
}

function setChoice(value: Choice) {
  try {
    localStorage.setItem(key, value);
    temporary = null;
  } catch (error) {
    if (!(error instanceof DOMException)) throw error;
    temporary = value;
    console.warn("Cookie choice applies to this tab only.");
  }
  window.dispatchEvent(new Event(key));
}

export function AnalyticsConsent({ settings = false }: { settings?: boolean }) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => null);
  const path = usePathname();

  useEffect(() => {
    if (settings) return;
    const page = window.location.origin === siteConfig.domain && paths.has(path)
      ? new URL(path, siteConfig.domain).href
      : null;
    syncAnalytics(choice === "allow", page);
    if (choice !== "allow" || !page) return;
    const onVisibility = () => {
      if (document.visibilityState === "visible") restoreChecks();
    };
    window.addEventListener("online", restoreChecks);
    window.addEventListener("pageshow", restoreChecks);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("online", restoreChecks);
      window.removeEventListener("pageshow", restoreChecks);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [choice, path, settings]);

  if (settings) {
    return (
      <button
        className="inline-flex min-h-11 items-center text-sm text-violet-200 underline underline-offset-4"
        onClick={() => setChoice(choice === "allow" ? "decline" : "allow")}
        type="button"
      >
        {choice === "allow" ? "Turn off analytics cookies" : "Allow analytics cookies"}
      </button>
    );
  }
  if (choice) return null;

  return (
    <aside aria-label="Analytics cookies" suppressHydrationWarning className="border-b border-white/15 bg-[#181328]">
      <script dangerouslySetInnerHTML={{ __html: restorePrompt }} />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <p className="max-w-xl text-sm leading-relaxed text-white/90">
          Optional Google Analytics cookies help us improve the site.
          Change your choice in the footer.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="secondary-cta" onClick={() => setChoice("decline")}>Decline</button>
          <button type="button" className="secondary-cta" onClick={() => setChoice("allow")}>Allow analytics</button>
        </div>
      </div>
    </aside>
  );
}
