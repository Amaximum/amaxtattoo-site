"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/content/site-content";
import { StudioPhone } from "@/components/studio-phone";
import { useBookingReturn } from "@/components/booking-navigation";
import type { portfolio } from "@/content/portfolio";
import { acceptedBooking, analyticsAllowed, trackTattooEvent } from "@/lib/analytics";
import { fieldLimits, serviceTypes, timeSlots, todayInToronto, validateBooking } from "@/lib/booking-validation";

const inputClass = "mt-1 block min-h-12 w-full min-w-0 rounded-lg border border-violet-300/75 bg-[#171425] px-3 py-3 text-base font-normal text-white placeholder:text-white/75 focus:border-white";

type Photo = (typeof portfolio)[number];
export const PhotoSelection = createContext<{
  photo: Photo | null;
  select: (photo: Photo | null) => void;
} | null>(null);

export function ConsultationPage({ children }: { children: ReactNode }) {
  const [photo, select] = useState<Photo | null>(null);
  return (
    <PhotoSelection.Provider value={{ photo, select }}>
      <main id="main">{children}</main>
    </PhotoSelection.Provider>
  );
}

export function BookingForm() {
  const selection = useContext(PhotoSelection);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const submitting = useRef(false);
  const requestId = useRef<string | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const returnToOpener = useBookingReturn(nameInput);
  const router = useRouter();

  // The selected-photo summary is inserted above the focused field in the same click.
  useLayoutEffect(() => {
    if (selection?.photo && document.activeElement === nameInput.current) {
      nameInput.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [selection?.photo]);

  function reportError(message: string) {
    setError(message);
    trackTattooEvent("form_error");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    const result = validateBooking(payload, new Date(), selection?.photo ? [selection.photo] : []);
    if (!result.ok) {
      reportError(result.error);
      return;
    }
    submitting.current = true;
    setLoading(true);
    setError("");
    let accepted = false;
    try {
      requestId.current ??= crypto.randomUUID();
      const measure = analyticsAllowed();
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": requestId.current,
          ...(measure ? { "X-Check-Receipt": "1" } : {}),
        },
        body: JSON.stringify(payload),
      });
      const body: unknown = response.headers.get("content-type")?.includes("application/json")
        ? await response.json()
        : null;
      if (!response.ok || !body || typeof body !== "object" || !("accepted" in body) || body.accepted !== true) {
        reportError([400, 409].includes(response.status) && body && typeof body === "object" && "error" in body && typeof body.error === "string"
          ? body.error
          : "We couldn’t confirm delivery. Please contact the studio directly.");
        return;
      }
      accepted = true;
      // SMTP acceptance alone does not confirm receipt by the studio.
      if (measure && "duplicate" in body && body.duplicate === false) {
        acceptedBooking(requestId.current, "received" in body && body.received === true);
      }
      router.replace("/thank-you");
    } catch (error) {
      if (!(error instanceof TypeError || error instanceof SyntaxError)) throw error;
      reportError("We couldn’t confirm delivery. Check your connection or contact the studio directly.");
    } finally {
      if (!accepted) {
        submitting.current = false;
        setLoading(false);
      }
    }
  }

  return (
    <form
      action="/api/booking"
      method="post"
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented && !loading && !event.nativeEvent.isComposing) {
          returnToOpener?.();
        }
      }}
      onInvalid={(event) => {
        if (event.target === event.currentTarget.querySelector("input:invalid, select:invalid, textarea:invalid")) {
          trackTattooEvent("form_error");
        }
      }}
      onChange={() => {
        if (!started.current) {
          started.current = true;
          trackTattooEvent("form_start");
        }
      }}
      aria-label="Tattoo consultation request"
      aria-busy={loading}
      className="grid min-w-0 gap-4 text-sm font-medium text-white/90"
    >
      {selection?.photo && (
        <div className="rounded-xl border border-violet-300/70 bg-violet-950/50 p-4" role="status">
          <input type="hidden" name="photoNumber" value={selection.photo.number} />
          <p className="font-bold text-white">Reference: Photo {selection.photo.number}</p>
          <p className="mt-1">{selection.photo.alt}</p>
          <p className="mt-2 text-white/80">For inspiration, not an exact copy. Tell us what you’d change.</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <a href="#portfolio" className="inline-flex min-h-11 items-center underline">Change photo</a>
            <button type="button" className="min-h-11 underline" disabled={loading} onClick={() => selection.select(null)}>
              Remove photo
            </button>
          </div>
        </div>
      )}
      <label>
        Name
        <input ref={nameInput} name="name" required autoComplete="name" maxLength={fieldLimits.name} className={inputClass} />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" maxLength={fieldLimits.email} className={inputClass} />
      </label>
      <label>
        Phone (optional)
        <input type="tel" name="phone" autoComplete="tel" maxLength={fieldLimits.phone} className={inputClass} />
      </label>
      <label>
        Town or city
        <input name="city" autoComplete="address-level2" placeholder="No street address needed" required maxLength={fieldLimits.city} className={inputClass} />
      </label>
      <label hidden>
        Leave this field blank
        <input name="website" autoComplete="off" tabIndex={-1} />
      </label>
      <label>
        Project type
        <select name="serviceType" required defaultValue="" className={`${inputClass} appearance-none pr-9`}>
          <option value="" disabled>Choose the closest fit</option>
          {serviceTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </label>
      <label>
        Your tattoo idea
        <textarea
          name="details"
          placeholder="Subject, approximate size and placement. What would you keep or change?"
          required
          maxLength={fieldLimits.details}
          rows={4}
          className={inputClass}
        />
      </label>
      <fieldset className="min-w-0">
        <legend className="text-white/80">Timing (optional, Toronto time)</legend>
        <div className="mt-2 grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3">
          <label className="min-w-0">
            Preferred date
            <input type="date" name="preferredDate" onFocus={(e) => { e.currentTarget.min = todayInToronto(); }} className={inputClass} />
          </label>
          <label className="min-w-0">
            Preferred time
            <select name="preferredTime" defaultValue="" className={`${inputClass} appearance-none pr-8`}>
              <option value="">Flexible</option>
              {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
            </select>
          </label>
        </div>
      </fieldset>
      <p className="text-sm font-normal leading-relaxed text-white/75">
        Your details are emailed to the studio to discuss your idea. Please leave out medical information.
        This request does not reserve a time.
      </p>
      <button
        type="submit"
        disabled={loading}
        className="primary-cta"
      >
        {loading ? "Sending request..." : "Request a consultation"}
      </button>
      {error && (
        <div role="alert" className="rounded-xl border border-rose-300/40 p-4 text-rose-200">
          <p>{error}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 text-white underline">
            <StudioPhone />
            <a className="py-3" href={`mailto:${siteConfig.email}`}>Email the studio</a>
          </div>
        </div>
      )}
      {returnToOpener && !loading && (
        <button type="button" onClick={returnToOpener} className="min-h-11 text-violet-200 underline underline-offset-4 hover:text-white">
          Back to where I was
        </button>
      )}
    </form>
  );
}
