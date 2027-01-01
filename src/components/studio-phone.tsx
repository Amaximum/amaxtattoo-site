import { siteConfig } from "@/content/site-content";

export function StudioPhone({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={`tel:${siteConfig.telephone}`}
      className="secondary-cta studio-phone"
      aria-label={`Call ${siteConfig.brand} at ${siteConfig.phone}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 3h4l2 5-2.5 2.5a15 15 0 0 0 6 6L16 14l5 2v4a1.5 1.5 0 0 1-1.5 1.5A17 17 0 0 1 2.5 4.5 1.5 1.5 0 0 1 4 3Z" />
      </svg>
      {compact ? "Call" : siteConfig.phone}
    </a>
  );
}
