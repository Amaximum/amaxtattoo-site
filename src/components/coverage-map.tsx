"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceLocation } from "@/content/site-content";

type CoverageMapProps = {
  locations: Pick<ServiceLocation, "name" | "slug">[];
};

export function CoverageMap({ locations }: CoverageMapProps) {
  const [showMap, setShowMap] = useState(false);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="hero-mesh grid min-h-56 place-items-center overflow-hidden rounded-2xl border border-white/15">
        {showMap ? (
          <iframe
            title="Aurora, Ontario area map, not the studio address"
            src="https://www.google.com/maps?q=Aurora%20Ontario&z=10&output=embed"
            className="h-[380px] w-full grayscale"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="p-6 text-center">
            <button type="button" className="secondary-cta" onClick={() => setShowMap(true)}>Load Google Maps</button>
            <p className="mt-3 text-sm text-white/75">Shows Aurora, not a street address. The map connects to Google.</p>
          </div>
        )}
      </div>
      <nav aria-label="Community guides" className="grid grid-cols-2 gap-2">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/locations/${location.slug}`}
            className="glass glass-hover flex min-h-14 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-white/90 hover:text-violet-300"
          >
            {location.name}<span aria-hidden="true" className="text-violet-300">→</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
