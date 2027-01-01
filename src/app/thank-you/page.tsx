import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultation Next Steps | AMAX Tattoo",
  description: "What to expect after sending a consultation request to AMAX Tattoo in Aurora.",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <main id="main" className="relative min-h-[80svh] flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/Pic/WhatsApp Image 2023-01-14 at 5.52.42 AM (1).jpeg"
        alt=""
        sizes="100vw"
        fill
        className="object-cover object-center"
        preload
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 to-black/90" />

      {/* Glow orb */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(124,58,237,0.25) 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-violet-500/40 bg-violet-600/20 backdrop-blur-sm">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-violet-300">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-200 mb-4">
          AMAX Tattoo
        </p>

        <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mb-6 leading-tight">
          Thank You!
        </h1>

        <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-violet-500/60 to-transparent mb-8" />

        <p className="text-xl text-white/80 leading-relaxed mb-4">
          After sending a request, look for a reply from the studio.
        </p>
        <p className="text-white/90 leading-relaxed mb-12">
          This page doesn’t confirm delivery or book a time. Check your spam folder if you haven’t heard back.
          Confirm availability, pricing and your appointment with the studio before visiting.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="primary-cta"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="secondary-cta"
          >
            Contact the studio
          </Link>
        </div>
      </div>
    </main>
  );
}
