"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { seasonalTheme, motionPaused, subscribeMotion, type Holiday, type Season } from "@/lib/season";
import { SeasonalToggle } from "@/components/seasonal-effects";

type ThemeKey = Season | Holiday;
type Particle = "snow" | "petal" | "leaf" | "spark" | "bat";
type Edge = "icicles" | "lights" | "stars" | "spider";
type Mascot = "snowman" | "sprig" | "sun" | "leaves" | "pumpkin";
type Box = { left: number; top: number; right: number; bottom: number };
type Layout = { mascot: { left: number; top: number } | null; toggle: { left: number; top: number } | null };

// One particle type, at most one header edge and one mascot per period, so effects never stack.
const themes: Record<ThemeKey, { particle: Particle; count: number; edge?: Edge; mascot: Mascot }> = {
  winter: { particle: "snow", count: 24, edge: "icicles", mascot: "snowman" },
  christmas: { particle: "snow", count: 16, edge: "lights", mascot: "snowman" },
  newyear: { particle: "snow", count: 16, edge: "stars", mascot: "snowman" },
  spring: { particle: "petal", count: 12, mascot: "sprig" },
  summer: { particle: "spark", count: 10, mascot: "sun" },
  autumn: { particle: "leaf", count: 10, mascot: "leaves" },
  halloween: { particle: "bat", count: 4, edge: "spider", mascot: "pumpkin" },
};

const ink = "#f0eeff";
const night = "#0b0814";
const gold = "#d4a64a";
const violet = "#a78bfa";
const snowmanBox = { width: 76, height: 94 };
const mascotBox = { width: 80, height: 80 };

function pickTheme(): ThemeKey {
  const preview = new URLSearchParams(window.location.search).get("amx-season");
  if (preview && preview in themes) return preview as ThemeKey;
  const { season, holiday } = seasonalTheme();
  return holiday ?? season;
}

function lightweight() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return Boolean(nav.connection?.saveData) || (nav.deviceMemory ?? 8) <= 2;
}

function makeParticles(kind: Particle, total: number) {
  const count = window.matchMedia("(max-width: 767px)").matches ? Math.ceil(total / 2) : total;
  const rnd = Math.random;
  const leaves = [["#e9a23b", "#b4521c"], ["#d9782a", "#8f3b16"], ["#f0c15a", "#c0701f"]];
  return Array.from({ length: count }, (_, i) => {
    const crystal = kind === "snow" && i % 4 === 0;
    const size = kind === "snow" ? (crystal ? 10 + rnd() * 6 : 3 + rnd() * 4)
      : kind === "petal" ? 9 + rnd() * 5
        : kind === "leaf" ? 12 + rnd() * 6
          : kind === "spark" ? 5 + rnd() * 6 : 36 + rnd() * 12;
    const duration = kind === "snow" ? 10 + rnd() * 9 : kind === "bat" ? 16 + rnd() * 12 : 12 + rnd() * 8;
    const [c1, c2] = leaves[i % leaves.length];
    const style = {
      "--x": `${((i + rnd()) * 100) / count}%`,
      "--y": `${8 + rnd() * 50}%`,
      "--s": `${size.toFixed(1)}px`,
      "--d": `${duration.toFixed(1)}s`,
      "--dl": `${(-rnd() * duration).toFixed(1)}s`,
      "--sw": `${(2.5 + rnd() * 3).toFixed(1)}s`,
      "--dx": `${((kind === "snow" ? 8 : 18) + rnd() * 14).toFixed(0)}px`,
      "--r": `${kind === "snow" ? 0 : (25 + rnd() * 40).toFixed(0)}deg`,
      "--o": (kind === "snow" ? 0.45 + rnd() * 0.5 : 0.75 + rnd() * 0.25).toFixed(2),
      "--c1": c1,
      "--c2": c2,
    } as CSSProperties;
    return { crystal, style };
  });
}

function relative(el: Element, base: DOMRect): Box {
  const r = el.getBoundingClientRect();
  return { left: r.left - base.left, top: r.top - base.top, right: r.right - base.left, bottom: r.bottom - base.top };
}

function clear(box: Box, blockers: Box[], width: number, height: number) {
  const gap = 10;
  return box.left >= 4 && box.top >= 0 && box.right <= width - 4 && box.bottom <= height &&
    blockers.every((b) => box.right + gap <= b.left || box.left - gap >= b.right || box.bottom + gap <= b.top || box.top - gap >= b.bottom);
}

// Decorations only go where they cannot cover copy, links, buttons or tattoo photos.
function planLayout(host: HTMLElement, mascot: { width: number; height: number }): Layout {
  const base = host.getBoundingClientRect();
  const width = base.width;
  const height = base.height;
  const content = [...host.querySelectorAll("h1, h2, p, a, button, img, nav, ul, dl, form")]
    .filter((el) => !el.closest("[data-amx-own]"))
    .map((el) => relative(el, base))
    .filter((b) => b.right > b.left && b.bottom > b.top);
  const size = 36;
  const toggleSpots = [
    { left: width - size - 12, top: height - size - 8 },
    { left: width - size - 12, top: 8 },
  ];
  const toggle = toggleSpots.find((p) => clear({ ...p, right: p.left + size, bottom: p.top + size }, content, width, height)) ?? null;
  const blockers = toggle ? [...content, { ...toggle, right: toggle.left + size, bottom: toggle.top + size }] : content;
  const textLeft = Math.min(...content.filter((b) => b.left < width / 2).map((b) => b.left), width);
  const top = height - mascot.height - 6;
  const mascotSpot = [textLeft, (width - mascot.width) / 2, width - mascot.width - 60, 16]
    .map((left) => ({ left, top }))
    .find((p) => clear({ ...p, right: p.left + mascot.width, bottom: p.top + mascot.height }, blockers, width, height)) ?? null;
  return { mascot: mascotSpot, toggle };
}

function subscribeReduced(update: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SeasonalScene() {
  const path = usePathname();
  const [key] = useState(pickTheme);
  const theme = themes[key];
  const reduced = useSyncExternalStore(subscribeReduced, reducedMotion, () => true);
  const paused = useSyncExternalStore(subscribeMotion, motionPaused, () => false);
  const [particles] = useState(() => (lightweight() ? [] : makeParticles(theme.particle, theme.count)));
  const [targets, setTargets] = useState<{ header: HTMLElement | null; host: HTMLElement | null; slot: HTMLElement | null }>();
  const [layout, setLayout] = useState<Layout>({ mascot: null, toggle: null });
  const mascotSize = theme.mascot === "snowman" ? snowmanBox : mascotBox;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.amxSeason = key;
    root.dataset.amxMotion = reduced ? "reduced" : paused ? "off" : "on";
  }, [key, paused, reduced]);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      if (document.hidden) root.dataset.amxHidden = "";
      else delete root.dataset.amxHidden;
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      delete root.dataset.amxHidden;
    };
  }, []);

  useEffect(() => {
    const host = document.querySelector<HTMLElement>("section.hero-mesh");
    if (host) host.dataset.amxStage = "";
    const found = {
      header: document.querySelector<HTMLElement>("header.site-header"),
      host,
      slot: document.querySelector<HTMLElement>("[data-amx-slot='mascot']"),
    };
    const size = theme.mascot === "snowman" ? snowmanBox : mascotBox;
    const plan = () => (host ? planLayout(host, size) : { mascot: null, toggle: null });
    const first = requestAnimationFrame(() => {
      setTargets(found);
      setLayout(plan());
    });
    if (!host) return () => cancelAnimationFrame(first);

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setLayout(plan()));
    };
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    if (host.firstElementChild) resize.observe(host.firstElementChild);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(frame);
      resize.disconnect();
      delete host.dataset.amxStage;
    };
  }, [path, theme.mascot]);

  useEffect(() => {
    const observed = document.querySelectorAll<HTMLElement>("[data-amx-own]");
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) delete el.dataset.offscreen;
        else el.dataset.offscreen = "";
      }
    });
    observed.forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [targets, layout]);

  useEffect(() => () => {
    const root = document.documentElement;
    delete root.dataset.amxSeason;
    delete root.dataset.amxMotion;
  }, []);

  if (!targets) return null;
  const { header, host, slot } = targets;
  const inHero = Boolean(host && layout.mascot);

  return (
    <>
      <style>{css}</style>
      {header && theme.edge && createPortal(<HeaderEdge edge={theme.edge} />, header)}
      {host && createPortal(
        <div className="amx-layer" data-amx-own="" aria-hidden="true">
          {!reduced && particles.length > 0 && <Particles kind={theme.particle} items={particles} />}
          {inHero && layout.mascot && (
            <span className="amx-mascot" style={{ ...layout.mascot, ...mascotSize }}>
              <MascotArt mascot={theme.mascot} />
            </span>
          )}
        </div>,
        host,
      )}
      {host && layout.toggle && !reduced && createPortal(
        <div className="amx-hero-toggle" data-amx-own="" style={layout.toggle}>
          <SeasonalToggle floating />
        </div>,
        host,
      )}
      {!inHero && slot && createPortal(
        <span
          className="amx-mascot amx-slotted"
          data-amx-own=""
          aria-hidden="true"
          style={theme.mascot === "snowman" ? { width: 48, height: 60 } : { width: 56, height: 56 }}
        >
          <MascotArt mascot={theme.mascot} />
        </span>,
        slot,
      )}
    </>
  );
}

function Particles({ kind, items }: { kind: Particle; items: ReturnType<typeof makeParticles> }) {
  return (
    <div className="amx-particles">
      <svg width="0" height="0" className="absolute">
        <symbol id="amx-flake" viewBox="-10 -10 20 20">
          <g stroke="#eef2ff" strokeWidth="1.3" strokeLinecap="round" fill="none">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path key={a} d="M0 0V-9M-2.4-6.6 0-4.6 2.4-6.6" transform={`rotate(${a})`} />
            ))}
          </g>
        </symbol>
        <symbol id="amx-bat" viewBox="0 0 40 20">
          <g fill={night} stroke="#e9e4ff" strokeWidth=".8" strokeLinejoin="round">
            <path d="M17.5 7C13 3 6 3 1 6c3 1 4 3 4.5 5 1.5-1.5 3.5-1.5 5 .5 1.5-1.5 4-1.5 5 .5.8-1 1.5-2 2-3zM22.5 7c4.5-4 11.5-4 16.5-1-3 1-4 3-4.5 5-1.5-1.5-3.5-1.5-5 .5-1.5-1.5-4-1.5-5 .5-.8-1-1.5-2-2-3z" />
            <path d="M18 5.2 17.6 2.4 19.3 4.6zM22 5.2 22.4 2.4 20.7 4.6z" />
            <ellipse cx="20" cy="9" rx="2.8" ry="4.6" />
          </g>
        </symbol>
      </svg>
      {items.map((p, i) => (
        <span key={i} className={`amx-p amx-${kind}${p.crystal ? " amx-crystal" : ""}`} style={p.style}>
          <i>
            {p.crystal && <svg viewBox="-10 -10 20 20"><use href="#amx-flake" /></svg>}
            {kind === "bat" && <svg viewBox="0 0 40 20"><use href="#amx-bat" /></svg>}
          </i>
        </span>
      ))}
    </div>
  );
}

function HeaderEdge({ edge }: { edge: Edge }) {
  if (edge === "spider") {
    return (
      <div className="amx-edge" data-amx-own="" aria-hidden="true">
        <span className="amx-spider">
          <svg viewBox="0 0 20 20">
            <g stroke="#e9e4ff" strokeWidth=".9" fill="none" strokeLinecap="round">
              <path d="M7.5 11 3 8 1 10M7.5 12.5 2.5 12 1 15M8 14 4.5 16 3.5 19M8 9.5 5 5.5 3 5.5" />
              <path d="M12.5 11 17 8 19 10M12.5 12.5 17.5 12 19 15M12 14 15.5 16 16.5 19M12 9.5 15 5.5 17 5.5" />
            </g>
            <circle cx="10" cy="12.5" r="3.2" fill={night} stroke="#e9e4ff" strokeWidth=".9" />
            <circle cx="10" cy="8.3" r="1.9" fill={night} stroke="#e9e4ff" strokeWidth=".9" />
          </svg>
        </span>
      </div>
    );
  }
  if (edge === "icicles") {
    return (
      <div className="amx-edge amx-icicles" data-amx-own="" aria-hidden="true">
        {[9, 31, 48, 74, 91].map((x, i) => (
          <i key={x} className="amx-drip" style={{ left: `${x}%`, animationDelay: `${i * 1.7}s` }} />
        ))}
      </div>
    );
  }
  const colors = edge === "stars" ? ["#fde68a", "#e5e7eb", "#fcd34d", "#ddd6fe"] : ["#c4b5fd", "#f9a8d4", "#fcd34d", "#93c5fd"];
  return (
    <div className={`amx-edge amx-garland amx-${edge}`} data-amx-own="" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <i
          key={i}
          className="amx-bulb"
          style={{
            left: i * 64 + 28,
            "--c": colors[i % colors.length],
            animationDuration: `${3 + (i % 5) * 0.35}s`,
            animationDelay: `${-((i * 0.9) % 4)}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function dots(cx: number, cy: number, r: number, from: number, to: number, n: number) {
  return Array.from({ length: n }, (_, k) => {
    const a = ((from + ((to - from) * k) / (n - 1)) * Math.PI) / 180;
    const d = r - (k % 3) * 2.6;
    return <circle key={k} cx={(cx + d * Math.cos(a)).toFixed(1)} cy={(cy + d * Math.sin(a)).toFixed(1)} r=".95" />;
  });
}

function MascotArt({ mascot }: { mascot: Mascot }) {
  if (mascot === "snowman") {
    return (
      <svg viewBox="0 0 100 124">
        <ellipse cx="50" cy="119" rx="34" ry="4" fill={ink} opacity=".12" />
        <g className="amx-wave">
          <path d="M28 80 12 64M16 68l-6 1M14 66l-1-6" stroke={gold} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
        <path d="M72 82 89 66" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
        <g transform="translate(80 50) rotate(-25)" stroke={ink} strokeWidth="1.3" strokeLinejoin="round" fill={night}>
          <rect x="0" y="7" width="15" height="3.2" rx="1" />
          <rect x="2" y="0" width="4" height="7" rx="1" />
          <rect x="7.5" y="0" width="4" height="7" rx="1" />
          <path d="M14 1.5v6" fill="none" />
          <path d="M1 10.2h3v11l-1.5 4-1.5-4z" />
          <circle cx="2.5" cy="28" r="1.3" fill={violet} stroke="none" />
        </g>
        <circle cx="50" cy="88" r="29" fill={night} stroke={ink} strokeWidth="2" />
        <g fill={ink} opacity=".55">{dots(50, 88, 25, -15, 75, 12)}</g>
        <path d="M50 102l-6.5-6.5a4 4 0 0 1 6.5-4.6 4 4 0 0 1 6.5 4.6z" fill="none" stroke={violet} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="50" cy="75" r="1.8" fill={ink} />
        <circle cx="50" cy="83" r="1.8" fill={ink} />
        <g className="amx-head">
          <circle cx="50" cy="46" r="18" fill={night} stroke={ink} strokeWidth="2" />
          <g fill={ink} opacity=".5">{dots(50, 46, 15, -20, 60, 6)}</g>
          <g className="amx-eyes" fill={ink}>
            <circle cx="43.5" cy="43" r="2.2" />
            <circle cx="56.5" cy="43" r="2.2" />
          </g>
          <path d="M50 48.5l11 2.5-11 2z" fill={gold} />
          <path d="M42.5 55q7.5 4.5 15 0" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeDasharray=".1 3.6" />
          <path d="M37 30V12h26v18" fill={night} stroke={ink} strokeWidth="2" />
          <path d="M37 25h26" stroke={gold} strokeWidth="3" />
          <path d="M31 31h38" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <path d="M32 62q18 9 36 0v6q-18 9-36 0z" fill={violet} />
        <path d="M59 67l4 15-7 1-2-15z" fill="#8b6fe0" />
      </svg>
    );
  }
  if (mascot === "pumpkin") {
    return (
      <svg viewBox="0 0 100 100">
        <ellipse cx="50" cy="94" rx="30" ry="3.5" fill={ink} opacity=".12" />
        <path d="M50 33c-5-10-1-18 7-22" stroke={gold} strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="50" cy="62" rx="38" ry="29" fill={night} stroke={ink} strokeWidth="2" />
        <path d="M50 33c-14 0-19 14-19 29s5 29 19 29M50 33c14 0 19 14 19 29s-5 29-19 29" fill="none" stroke={ink} strokeWidth="1.5" opacity=".6" />
        <g fill={ink} opacity=".5">{dots(50, 62, 33, 110, 200, 9)}</g>
        <g className="amx-flicker" fill="#f4b740">
          <path d="M34 57l7-10 7 10zM52 57l7-10 7 10z" />
          <path d="M30 67q20 14 40 0l-5 8-5-4-5 5-5-5-5 5-5-4z" />
        </g>
      </svg>
    );
  }
  if (mascot === "sun") {
    return (
      <svg viewBox="0 0 100 100">
        <g className="amx-rays" stroke={gold} strokeWidth="2" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, k) => (
            <path key={k} d={k % 2 ? "M50 26V16" : "M50 26V9"} transform={`rotate(${k * 30} 50 50)`} />
          ))}
        </g>
        <circle cx="50" cy="50" r="19" fill={night} stroke={ink} strokeWidth="2" />
        <g fill={ink} opacity=".5">{dots(50, 50, 16, 20, 110, 7)}</g>
        <path d="M41 47q3 3 6 0M53 47q3 3 6 0M43 56q7 6 14 0" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (mascot === "sprig") {
    return (
      <svg viewBox="0 0 100 100">
        <g className="amx-sway">
          <path d="M14 96C26 76 40 62 58 50S84 26 90 10" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M40 66c-8-2-14-8-16-16M60 48c6-6 14-8 22-6M76 30c-6-6-8-12-6-20" stroke={ink} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M30 80q-12-2-15-14 12 1 15 14zM50 57q2-12 14-15-1 12-14 15z" fill={night} stroke={ink} strokeWidth="1.2" />
          {[[24, 50], [82, 42], [70, 10], [90, 10]].map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <circle key={a} cx="0" cy="-4.5" r="3.8" transform={`rotate(${a})`} fill="#f7c3d7" stroke="#fff" strokeOpacity=".6" strokeWidth=".6" />
              ))}
              <circle r="1.6" fill={gold} />
            </g>
          ))}
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100">
      <g className="amx-sway">
        <path d="M50 96V58" stroke={ink} strokeWidth="1.6" />
        <path d="M50 58C28 56 14 40 18 14c12 10 26 12 32 44z" fill="#c8641e" stroke={ink} strokeWidth="1.3" />
        <path d="M50 62C70 58 86 44 84 20c-12 8-28 12-34 42z" fill="#e0a23b" stroke={ink} strokeWidth="1.3" />
        <path d="M50 58 26 24M50 62 78 28" stroke={night} strokeWidth="1.2" opacity=".6" />
        <ellipse cx="50" cy="84" rx="6" ry="7" fill="#8f5a2b" stroke={ink} strokeWidth="1.2" />
        <path d="M43 79q7-8 14 0z" fill={night} stroke={ink} strokeWidth="1.2" />
      </g>
    </svg>
  );
}

const icicles = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='16'><defs><linearGradient id='g' x2='0' y2='1'><stop offset='0' stop-color='#f4f9ff' stop-opacity='.9'/><stop offset='1' stop-color='#9cc7ff' stop-opacity='.12'/></linearGradient></defs><path fill='url(#g)' d='M0 0h120v2H0zM5 2l3 9 3-9zM17 2l2 5 2-5zM28 2l3.5 13 3.5-13zM45 2l2.5 7 2.5-7zM58 2l1.5 4 1.5-4zM71 2l4 14 4-14zM89 2l2 6 2-6zM101 2l3 10 3-10z'/></svg>",
)}")`;

const wire = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='18'><path d='M0 1.5Q32 14 64 1.5' fill='none' stroke='#9d8fc2' stroke-opacity='.85' stroke-width='1.2'/></svg>",
)}")`;

const pausedSel = ":is(html[data-amx-motion=off],html[data-amx-hidden])";

const css = `
[data-amx-stage]{position:relative;isolation:isolate}
.amx-layer{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.amx-particles{position:absolute;inset:0;container-type:size;-webkit-mask-image:linear-gradient(#000 72%,transparent);mask-image:linear-gradient(#000 72%,transparent);transition:opacity .6s,visibility .6s}
.amx-p{position:absolute;top:0;left:var(--x);width:var(--s);height:var(--s);opacity:var(--o);animation:amx-fall var(--d) linear var(--dl) infinite}
.amx-p>i{display:block;width:100%;height:100%;animation:amx-sway var(--sw) ease-in-out var(--dl) infinite alternate}
.amx-p svg,.amx-mascot svg,.amx-spider svg{display:block;width:100%;height:100%;overflow:visible}
.amx-snow>i{border-radius:50%;background:radial-gradient(circle,#fff 0 30%,rgb(240 238 255/.4) 55%,transparent 70%)}
.amx-crystal>i{background:none}
.amx-petal>i{border-radius:80% 0 80% 0;background:linear-gradient(135deg,#ffe7f1,#f2a5c5)}
.amx-leaf>i{border-radius:0 80% 0 80%;background:linear-gradient(135deg,var(--c1),var(--c2))}
.amx-spark{top:auto;bottom:0;animation-name:amx-rise}
.amx-spark>i{border-radius:50%;background:radial-gradient(circle,#fff3c4 0 20%,rgb(212 166 74/.5) 45%,transparent 70%);animation:amx-sway var(--sw) ease-in-out var(--dl) infinite alternate,amx-pulse 3s ease-in-out var(--dl) infinite alternate}
.amx-bat{left:0;top:var(--y);height:calc(var(--s)/2);animation-name:amx-fly}
.amx-bat>i{animation:amx-flap .6s ease-in-out infinite}
.amx-mascot{position:absolute;pointer-events:none}
.amx-slotted{position:relative;display:block;flex:none}
.amx-hero-toggle{position:absolute;z-index:1}
.amx-wave{transform-box:view-box;transform-origin:28px 80px;animation:amx-wave 6s ease-in-out infinite}
.amx-head{transform-box:view-box;transform-origin:50px 64px;animation:amx-tilt 3.5s ease-in-out infinite alternate}
.amx-eyes{transform-box:view-box;transform-origin:50px 43px;animation:amx-blink 5s infinite}
.amx-rays{transform-box:view-box;transform-origin:50px 50px;animation:amx-spin 60s linear infinite}
.amx-sway{transform-box:view-box;transform-origin:50px 100px;animation:amx-swing 5s ease-in-out infinite alternate}
.amx-flicker{animation:amx-glow 2.6s ease-in-out infinite alternate}
.amx-edge{position:absolute;left:0;right:0;top:100%;height:20px;overflow:hidden;pointer-events:none;transition:opacity .3s,visibility .3s}
.amx-icicles{height:16px;background:${icicles} repeat-x}
.amx-drip{position:absolute;top:9px;width:3px;height:4px;border-radius:50%;background:#dcecff;opacity:0;animation:amx-drip 8.5s ease-in infinite}
.amx-garland{background:${wire} repeat-x}
.amx-bulb{position:absolute;top:6px;width:8px;height:12px;animation:amx-glow 3s ease-in-out infinite alternate}
.amx-bulb::before{content:"";position:absolute;inset:-5px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 65%);opacity:.55}
.amx-lights .amx-bulb::after{content:"";position:absolute;left:1px;top:3px;width:6px;height:6px;border-radius:50% 0 50% 50%;transform:rotate(-45deg);background:var(--c)}
.amx-stars .amx-bulb::after{content:"";position:absolute;inset:1px -1px;background:var(--c);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}
.amx-spider{position:absolute;right:22%;top:2px;width:14px;height:14px;animation:amx-bob 4s ease-in-out infinite alternate}
.amx-spider::before{content:"";position:absolute;left:50%;bottom:60%;height:40px;border-left:1px solid rgb(233 228 255/.55)}
.site-header[data-scrolled] .amx-edge,.site-header:has(#mobile-menu:not([hidden])) .amx-edge,html:has(.consent-prompt) .amx-edge{opacity:0;visibility:hidden}
${pausedSel} :is(.amx-layer,.amx-edge,.amx-mascot) *,[data-offscreen] *,.site-header[data-scrolled] .amx-edge *{animation-play-state:paused!important}
html[data-amx-motion=off] .amx-particles{opacity:0;visibility:hidden}
@media (prefers-reduced-motion:reduce){[data-amx-own],[data-amx-own] *,.amx-mascot,.amx-mascot *{animation:none!important;transition:none!important}}
@media (max-width:359px){.amx-edge{display:none}}
@keyframes amx-fall{from{transform:translate3d(0,-40px,0)}to{transform:translate3d(0,calc(100cqh + 40px),0)}}
@keyframes amx-rise{from{transform:translate3d(0,40px,0)}to{transform:translate3d(0,calc(-100cqh - 40px),0)}}
@keyframes amx-fly{from{transform:translate3d(-60px,0,0)}to{transform:translate3d(calc(100cqw + 60px),0,0)}}
@keyframes amx-sway{from{transform:translateX(calc(var(--dx)*-1)) rotate(calc(var(--r)*-1))}to{transform:translateX(var(--dx)) rotate(var(--r))}}
@keyframes amx-pulse{from{opacity:.35}to{opacity:1}}
@keyframes amx-flap{50%{transform:scaleY(.6)}}
@keyframes amx-glow{from{opacity:.42}to{opacity:1}}
@keyframes amx-wave{0%,55%,100%{transform:rotate(0)}65%,85%{transform:rotate(18deg)}75%,95%{transform:rotate(-6deg)}}
@keyframes amx-tilt{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes amx-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes amx-drip{0%,70%{transform:translateY(0);opacity:0}76%{opacity:.85}100%{transform:translateY(10px);opacity:0}}
@keyframes amx-bob{from{transform:translateY(0)}to{transform:translateY(4px)}}
@keyframes amx-spin{to{transform:rotate(360deg)}}
@keyframes amx-swing{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}
`;
