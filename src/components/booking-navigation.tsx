"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";

type Visit = {
  from: string;
  to: string;
  opener: HTMLElement;
  source: string;
  scrollY: number;
};

const Navigation = createContext<{
  open: (link: HTMLAnchorElement, source: string) => void;
  visit: Visit | null;
  returnToOpener: (() => void) | null;
} | null>(null);

function focusName(input: HTMLInputElement | null) {
  input?.focus({ preventScroll: true });
  input?.scrollIntoView({ block: "center", behavior: "instant" });
}

function restore({ from, opener, source, scrollY }: Visit) {
  // Let the page transition and the removal of the return button settle before restoring the viewport.
  requestAnimationFrame(() => {
    if (location.pathname !== from) return;
    const target = opener.isConnected && opener.getClientRects().length
      ? opener
      : document.querySelector<HTMLElement>(`[data-booking-link="${source}"]`);
    if (!target) return;
    target.focus({ preventScroll: true });
    window.scrollTo({ top: scrollY, behavior: "instant" });
    const bounds = target.getBoundingClientRect();
    const header = document.querySelector(".site-header");
    if (!header?.contains(target) && (bounds.top < (header?.getBoundingClientRect().bottom ?? 0) || bounds.bottom > innerHeight)) {
      target.scrollIntoView({ block: "center", behavior: "instant" });
    }
  });
}

export function BookingNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const crossPage = useRef<Visit | null>(null);
  const [visit, setVisit] = useState<Visit | null>(null);

  useEffect(() => {
    const jump = crossPage.current;
    if (jump && jump.to !== pathname) {
      crossPage.current = null;
      if (jump.from === pathname) restore(jump);
    }

    // A later, ordinary visit to this route must not inherit a previous opener.
    return () => setVisit((current) => current?.to === pathname ? null : current);
  }, [pathname]);

  useEffect(() => {
    if (!visit || visit.from !== visit.to) return;
    const onBack = () => {
      if (location.pathname === visit.from) restore(visit);
      setVisit(null);
    };
    window.addEventListener("popstate", onBack, true);
    return () => window.removeEventListener("popstate", onBack, true);
  }, [visit]);

  function open(link: HTMLAnchorElement, source: string) {
    // A closed photo dialog cannot receive focus. Return to its visible gallery control.
    const trigger = document.activeElement;
    let opener: HTMLElement = link;
    if (link.closest("dialog")) {
      opener = trigger instanceof HTMLButtonElement && trigger.matches('#portfolio [aria-haspopup="dialog"]')
        ? trigger
        : document.querySelector<HTMLElement>('#portfolio button[aria-haspopup="dialog"]') ?? link;
    }
    const jump = { from: pathname, to: link.pathname, opener, source, scrollY: window.scrollY };
    setVisit(jump);
    crossPage.current = jump.to === pathname ? null : jump;
    if (jump.to === pathname) focusName(document.querySelector('#booking input[name="name"]'));
  }

  function returnToOpener() {
    if (!visit) return;
    setVisit(null);
    if (pathname !== visit.from) {
      if (location.hash === "#booking") router.back();
      else router.push(visit.from, { scroll: false });
    } else {
      restore(visit);
    }
  }

  const active = visit?.to === pathname ? visit : null;
  return (
    <Navigation.Provider value={{ open, visit: active, returnToOpener: active ? returnToOpener : null }}>
      {children}
    </Navigation.Provider>
  );
}

export function BookingLink({ source, href = "#booking", onClick, ...props }: Omit<ComponentProps<"a">, "href"> & {
  href?: "#booking" | "/#booking" | "/contact#booking";
  source: string;
}) {
  const navigation = useContext(Navigation);
  return (
    <Link tabIndex={0} {...props} href={href} scroll={false} prefetch={false} data-booking-link={source} onClick={(event) => {
      if (event.button || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
      onClick?.(event);
      if (!event.defaultPrevented) navigation?.open(event.currentTarget, source);
    }} />
  );
}

export function useBookingReturn(input: RefObject<HTMLInputElement | null>) {
  const navigation = useContext(Navigation);
  const visit = navigation?.visit;
  // A route change can finish before the destination form has mounted.
  useLayoutEffect(() => {
    if (visit && visit.from !== visit.to) focusName(input.current);
  }, [input, visit]);
  return navigation?.returnToOpener;
}
