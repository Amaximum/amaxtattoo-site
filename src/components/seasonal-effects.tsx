"use client";

import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";
import { motionPaused, setMotionPaused, subscribeMotion } from "@/lib/season";

// Decorations are loaded as a separate chunk once the page has finished loading and the main
// thread is idle, so they never compete with the hero image or first interaction.
export function SeasonalEffects() {
  const [Scene, setScene] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("amx-season") === "off") return;
    let cancelled = false;
    let idle = 0;
    let timer = 0;
    const load = () => {
      import("@/components/seasonal-decor").then(({ SeasonalScene }) => {
        if (!cancelled) setScene(() => SeasonalScene);
      });
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(load, { timeout: 4000 });
      } else {
        timer = window.setTimeout(load, 1500);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);

  return Scene ? <Scene /> : null;
}

export function SeasonalToggle({ floating = false }: { floating?: boolean }) {
  const on = !useSyncExternalStore(subscribeMotion, motionPaused, () => false);
  const action = on ? "Pause seasonal animation" : "Play seasonal animation";

  if (floating) {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Seasonal animation"
        title={action}
        onClick={() => setMotionPaused(on)}
        className="amx-toggle grid size-9 place-items-center rounded-full border border-white/40 bg-[#0b0814]/85 text-white hover:border-white/80 hover:bg-[#1c1530]"
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
          {on ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      title={action}
      onClick={() => setMotionPaused(on)}
      className="amx-toggle inline-flex min-h-11 items-center text-sm text-violet-200 underline underline-offset-4"
    >
      Seasonal animation:&nbsp;<span className="inline-block w-[2em] text-left">{on ? "On" : "Off"}</span>
    </button>
  );
}
