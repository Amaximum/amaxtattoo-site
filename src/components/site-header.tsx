"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mainNav, siteConfig } from "@/content/site-content";
import { trackTattooEvent } from "@/lib/analytics";
import { StudioPhone } from "@/components/studio-phone";
import { BookingLink } from "@/components/booking-navigation";

export function LogoMark({ sizes, className }: { sizes: string; className: string }) {
  return (
    <span className={`amax-mark ${className}`}>
      <Image src="/logotip.png" alt="" width={506} height={379} sizes={sizes} className="amax-mark-glow" />
      <Image src="/logotip.png" alt="" width={506} height={379} sizes={sizes} className="amax-mark-core" />
    </span>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const hasForm = path === "/" || path === "/contact" || path.startsWith("/locations/");

  useEffect(() => {
    const compact = window.matchMedia("(max-width: 1023px) and (min-height: 460px)");
    function updateBar() {
      const viewport = window.visualViewport;
      const keyboard = viewport && viewport.height < window.innerHeight * 0.8;
      const visible = compact.matches && !keyboard && window.scrollY >= window.innerHeight &&
        !Array.from(document.querySelectorAll("#booking, #portfolio, body > footer")).some((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top < window.innerHeight && bounds.bottom > 0;
        });
      setShowBar(visible);
      setScrolled(window.scrollY > 24);
    }
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    window.visualViewport?.addEventListener("resize", updateBar);
    return () => {
      window.removeEventListener("scroll", updateBar);
      window.removeEventListener("resize", updateBar);
      window.visualViewport?.removeEventListener("resize", updateBar);
    };
  }, [path]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.target instanceof Node && menuButton.current?.contains(event.target)) return;
      setMenuOpen(false);
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.protocol === "tel:") trackTattooEvent("phone_click");
      else if (link.protocol === "mailto:") trackTattooEvent("email_click");
      else if (link.href === siteConfig.instagram) trackTattooEvent("instagram_click");
      else if (link.hash === "#booking") trackTattooEvent("consultation_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      className="site-header sticky top-0 z-50 border-b border-white/15 bg-background"
      data-scrolled={scrolled || undefined}
    >
      {/* Color-to-alpha from black (alpha = max channel) softens the logo edge; the silhouette keeps its dark interior opaque. */}
      <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
        <filter id="amax-alpha" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 1 0" result="r" />
          <feColorMatrix in="SourceGraphic" values="0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 1 0" result="g" />
          <feColorMatrix in="SourceGraphic" values="0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 1 0" result="b" />
          <feBlend in="r" in2="g" mode="lighten" result="rg" />
          <feBlend in="rg" in2="b" mode="lighten" result="max" />
          <feColorMatrix in="max" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1 0 0 0 1" result="clear" />
          <feComposite in="SourceGraphic" in2="clear" operator="arithmetic" k1="0" k2="1" k3="-1" k4="0" />
        </filter>
        <clipPath id="amax-silhouette" clipPathUnits="objectBoundingBox">
          <path clipRule="evenodd" d="M.499 .937 .497 .92 .483 .877 .478 .867 .464 .856 .478 .838 .48 .83 .477 .825 .471 .819 .461 .814 .447 .798 .438 .795 .419 .795 .412 .803 .416 .811 .413 .812 .408 .801 .41 .794 .417 .788 .417 .785 .407 .779 .388 .778 .382 .782 .386 .785 .385 .788 .38 .79 .374 .79 .368 .785 .367 .772 .364 .769 .358 .769 .355 .773 .352 .764 .347 .759 .333 .757 .325 .752 .314 .754 .305 .752 .291 .756 .286 .76 .28 .759 .274 .764 .279 .769 .278 .771 .267 .761 .268 .759 .283 .745 .302 .737 .301 .735 .272 .733 .256 .73 .239 .72 .22 .725 .214 .731 .153 .739 .094 .761 .123 .706 .112 .696 .093 .686 .07 .676 .045 .669 .042 .666 .106 .64 .107 .637 .101 .632 .078 .621 .095 .608 .09 .6 .084 .595 .026 .594 .01 .571 .012 .57 .062 .569 .073 .558 .064 .545 .057 .526 .104 .524 .104 .516 .09 .497 .087 .487 .081 .484 .115 .479 .119 .474 .118 .468 .12 .468 .186 .468 .19 .468 .186 .471 .189 .471 .206 .454 .217 .45 .231 .448 .237 .442 .237 .437 .263 .423 .264 .41 .256 .403 .25 .403 .236 .409 .214 .407 .206 .411 .198 .411 .184 .414 .175 .412 .159 .414 .134 .409 .126 .403 .124 .4 .129 .389 .125 .381 .123 .368 .125 .352 .133 .336 .142 .326 .156 .314 .176 .302 .198 .293 .242 .283 .305 .277 .316 .274 .327 .262 .329 .252 .326 .244 .316 .238 .309 .239 .302 .245 .299 .244 .297 .234 .298 .231 .308 .225 .325 .222 .336 .225 .346 .231 .355 .247 .363 .249 .375 .239 .374 .228 .361 .199 .352 .186 .341 .175 .329 .17 .326 .149 .316 .128 .319 .127 .344 .132 .369 .132 .371 .133 .374 .148 .383 .153 .396 .154 .398 .17 .405 .175 .413 .175 .418 .17 .417 .162 .405 .154 .42 .141 .424 .134 .449 .15 .46 .15 .469 .141 .464 .131 .474 .125 .478 .115 .478 .107 .471 .094 .48 .086 .488 .075 .501 .046 .514 .073 .526 .088 .532 .094 .526 .104 .524 .115 .529 .125 .54 .131 .536 .144 .543 .15 .557 .15 .57 .141 .576 .132 .579 .132 .584 .139 .598 .151 .617 .154 .627 .146 .628 .132 .656 .131 .684 .127 .687 .128 .677 .149 .673 .17 .664 .172 .651 .183 .63 .223 .627 .231 .627 .239 .633 .247 .642 .249 .645 .247 .656 .231 .667 .225 .681 .222 .692 .225 .703 .231 .708 .239 .703 .246 .695 .241 .684 .24 .681 .241 .677 .247 .675 .255 .677 .263 .686 .274 .709 .279 .761 .283 .808 .293 .827 .302 .847 .314 .863 .33 .872 .342 .877 .355 .879 .365 .878 .379 .875 .387 .884 .397 .88 .404 .866 .407 .858 .412 .778 .412 .769 .409 .761 .412 .75 .411 .742 .413 .738 .416 .736 .418 .738 .423 .764 .437 .758 .442 .761 .448 .778 .448 .789 .451 .799 .458 .808 .467 .891 .467 .893 .468 .89 .471 .891 .474 .896 .479 .916 .481 .916 .484 .899 .516 .907 .524 .941 .526 .947 .529 .936 .547 .931 .553 .929 .558 .93 .566 .935 .569 .985 .57 .989 .571 .974 .596 .935 .597 .927 .601 .918 .603 .908 .613 .92 .621 .919 .623 .899 .632 .891 .64 .921 .654 .957 .666 .899 .689 .874 .706 .901 .759 .899 .76 .869 .748 .849 .742 .836 .741 .819 .737 .772 .733 .756 .723 .739 .73 .72 .734 .717 .737 .725 .744 .753 .743 .758 .748 .756 .761 .753 .765 .75 .764 .742 .765 .736 .762 .731 .763 .722 .772 .709 .773 .695 .758 .678 .752 .67 .757 .653 .761 .642 .772 .64 .77 .637 .771 .634 .774 .633 .785 .628 .789 .617 .791 .606 .784 .598 .785 .59 .793 .591 .806 .584 .813 .586 .806 .576 .798 .559 .798 .553 .801 .546 .81 .523 .827 .523 .835 .525 .843 .535 .856 .523 .869 .514 .885ZM.244 .747 .244 .745 .246 .745ZM.775 .752 .759 .745 .772 .748 .776 .751ZM.244 .761 .242 .753 .247 .747 .245 .753 .247 .759ZM.25 .765 .245 .761 .247 .759ZM.75 .767 .746 .766 .747 .765ZM.286 .773 .279 .772 .286 .77ZM.581 .815 .579 .814 .581 .813 .583 .814Z" />
        </clipPath>
      </svg>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-[clamp(4px,1.8vw,18px)] px-[clamp(8px,3vw,32px)] py-1.5 lg:py-2">
        <Link
          href="/"
          aria-label="AMAX Tattoo home"
          className="group flex min-h-[44px] shrink-0 items-center gap-2"
        >
          <LogoMark
            sizes="110px"
            className="site-logo [--mark-h:42px] min-[360px]:[--mark-h:50px] lg:[--mark-h:56px]"
          />
          <div className="site-wordmark hidden flex-col leading-none min-[520px]:flex">
            <span className="font-display text-base font-bold tracking-wider text-white transition group-hover:text-violet-300 sm:text-lg">
              {siteConfig.brand.split(" ")[0]}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Tattoo Studio
            </span>
          </div>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={path === item.href ? "page" : undefined}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white aria-[current=page]:text-violet-200"
              >
                {item.label}
              </Link>
            ))}
        </nav>
        <div className="header-actions ml-auto flex items-center gap-1.5 sm:gap-3 lg:ml-0" data-bottom={showBar && !menuOpen}>
          <StudioPhone compact />
          <BookingLink source="header" className="primary-cta" aria-label="Book Consultation" href={hasForm ? "#booking" : "/contact#booking"}>
            <span>Book<span className="action-detail"> Consultation</span></span>
          </BookingLink>
        </div>
        <button
          type="button"
          ref={menuButton}
          className="flex size-[44px] shrink-0 flex-col items-center justify-center gap-[5px] rounded-lg text-white hover:bg-white/10 lg:hidden"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setMenuOpen((open) => !open);
          }}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-[2px] w-[24px] bg-current transition ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full overflow-y-auto border-y border-white/15 bg-background px-4 py-3 shadow-xl lg:hidden"
      >
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            tabIndex={0}
            aria-current={path === item.href ? "page" : undefined}
            className="block rounded-lg px-3 py-3 font-medium text-white/90 hover:bg-white/10 aria-[current=page]:text-violet-200"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
