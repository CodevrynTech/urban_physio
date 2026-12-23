"use client";

import { useEffect, useRef } from "react";

/**
 * Signature scroll instrument: a drawn spine, a plumb line and a goniometer-style dial.
 * At the top of the page the vertebrae sit off-axis; scrolling brings each one onto the plumb line,
 * the needle settles at 0 and the instrument "locks": the spine takes the logo's green → teal colours.
 *
 * - One CSS variable (--p, 0 → 1) drives every transform (see globals.css). GSAP only scrubs --p.
 * - Transforms and opacity only. Fully reversible. No pinning.
 * - No JS / reduced motion: --p stays 1 and the aligned, locked state is shown.
 * - It is an illustration: no numbers that could read as a patient measurement.
 */

/** Logo spine colours, top → bottom. */
const LOGO_SPINE = ["#a6cf4e", "#8cc85a", "#74c06a", "#63ba8a", "#55b096", "#4aa6a0", "#3f9ca8", "#3592ad", "#2c88b0", "#257fb2"];
const colourAt = (t: number) => LOGO_SPINE[Math.min(LOGO_SPINE.length - 1, Math.round(t * (LOGO_SPINE.length - 1)))];

interface V {
  y: number;
  w: number;
  h: number;
  dx: number;
  rot: number;
  c: string;
}

/** Deterministic S-curve offsets so server and client render the same geometry. */
function vertebrae(count: number, top: number, bottom: number, scale: number, amp: number): V[] {
  const out: V[] = [];
  const gap = 4 * scale;
  // size grows from neck to lower back
  const sizes = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return { w: (34 + t * 40) * scale, h: (11 + t * 13) * scale };
  });
  const total = sizes.reduce((s, v) => s + v.h, 0) + gap * (count - 1);
  const k = (bottom - top) / total;
  let y = top;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const { w, h } = sizes[i];
    const hh = h * k;
    const curve = Math.sin(t * Math.PI * 1.55 + 0.35);
    const jitter = Math.sin(i * 12.9898) * 0.18;
    out.push({
      y,
      w,
      h: hh,
      dx: Math.round(amp * (curve + jitter) * 10) / 10,
      rot: Math.round((Math.cos(t * Math.PI * 1.55 + 0.35) * 7 + jitter * 6) * 10) / 10,
      c: colourAt(t),
    });
    y += hh + gap * k;
  }
  return out;
}

function Vertebra({ v, cx }: { v: V; cx: number }) {
  const x = cx - v.w / 2;
  const procY = v.y + v.h * 0.45;
  return (
    <g className="vertebra" style={{ ["--dx" as string]: v.dx, ["--rot" as string]: v.rot, ["--c" as string]: v.c } as React.CSSProperties}>
      <line x1={x - v.w * 0.32} x2={x} y1={procY} y2={procY} stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.25" strokeLinecap="round" />
      <line x1={x + v.w} x2={x + v.w * 1.32} y1={procY} y2={procY} stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.25" strokeLinecap="round" />
      <rect className="vertebra-body" x={x} y={v.y} width={v.w} height={v.h} rx={Math.min(6, v.h / 2.4)} />
      <line x1={cx} x2={cx} y1={v.y + 2} y2={v.y + v.h - 2} stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
    </g>
  );
}

/** Goniometer dial: ticks every 10°, the needle settles at the plumb (0). */
function Dial({ cx, cy, r, needleFrom, label }: { cx: number; cy: number; r: number; needleFrom: number; label: boolean }) {
  const ticks = [];
  for (let a = -90; a <= 90; a += 10) {
    const rad = ((a - 90) * Math.PI) / 180;
    const long = a % 30 === 0;
    const r1 = r - (long ? 12 : 6);
    ticks.push(
      <line key={a} x1={cx + Math.cos(rad) * r1} y1={cy + Math.sin(rad) * r1} x2={cx + Math.cos(rad) * r} y2={cy + Math.sin(rad) * r} stroke="currentColor" strokeOpacity={long ? 0.75 : 0.35} strokeWidth={long ? 1.25 : 1} />,
    );
  }
  return (
    <g>
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="currentColor" strokeOpacity="0.3" />
      <line x1={cx - r - 8} x2={cx + r + 8} y1={cy} y2={cy} stroke="currentColor" strokeOpacity="0.3" />
      {ticks}
      {label && (
        <text x={cx} y={cy - r - 10} textAnchor="middle" className="fill-current font-mono text-[11px]" opacity="0.75">
          0
        </text>
      )}
      <g className="needle" style={{ ["--needle-from" as string]: needleFrom, transformOrigin: `${cx}px ${cy}px` } as React.CSSProperties}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - r + 4} stroke="var(--color-navy)" strokeWidth="2" strokeLinecap="round" />
        <circle cx={cx} cy={cy - r + 4} r="2.5" fill="var(--color-navy)" />
      </g>
      <circle cx={cx} cy={cy} r="5" fill="var(--color-porcelain)" stroke="var(--color-navy)" strokeWidth="1.5" />
    </g>
  );
}

function LockMark({ x, y }: { x: number; y: number }) {
  return (
    <g className="lock-mark" transform={`translate(${x} ${y})`}>
      <rect x="0" y="-13" width="88" height="22" rx="2" fill="var(--color-navy)" />
      <path d="M9 -2 l4 4 l8 -9" fill="none" stroke="var(--color-spine)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="28" y="2.5" className="font-mono text-[10.5px] tracking-[0.08em]" fill="var(--color-porcelain)">
        IN LINE
      </text>
    </g>
  );
}

const FULL = { w: 440, h: 700, cx: 200, top: 96, bottom: 560 };
const fullV = vertebrae(17, FULL.top, FULL.bottom, 1.15, 26);
const COMPACT = { w: 360, h: 168, cx: 78 };
const compactV = vertebrae(11, 22, 150, 0.62, 11);

export function SpineInstrument({ variant, triggerId, label }: { variant: "full" | "compact"; triggerId: string; label: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const trigger = document.getElementById(triggerId);
    if (!svg || !trigger) return;
    const query =
      variant === "full"
        ? "(min-width: 64rem) and (prefers-reduced-motion: no-preference)"
        : "(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)";
    const mq = window.matchMedia(query);

    /**
     * Desktop: the hero is sticky for 55 % of a viewport (CSS, motion-safe only), so the whole
     * instrument stays in view while it aligns. Phones: no sticky; alignment completes within
     * 30 % of a viewport, while the compact instrument is still fully on screen.
     */
    const distance = variant === "full" ? 0.55 : 0.3;
    let teardown = () => {};
    let armed = false;
    let generation = 0;

    const setup = async () => {
      const mine = ++generation;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (mine !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      svg.dataset.locked = "false";
      const headerH = () => document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const tween = gsap.fromTo(
        svg,
        { "--p": 0 },
        {
          "--p": 1,
          ease: "none",
          scrollTrigger: {
            trigger,
            /** The hero starts below the sticky header, so start counting when it reaches the header. */
            start: () => `top ${Math.round(headerH())}px`,
            end: () => `+=${Math.round(window.innerHeight * distance)}`,
            scrub: 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const locked = self.progress > 0.985 ? "true" : "false";
              if (svg.dataset.locked !== locked) svg.dataset.locked = locked;
            },
          },
        },
      );
      teardown = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        svg.style.removeProperty("--p");
        svg.dataset.locked = "true";
      };
    };

    /** Re-arm when the viewport crosses the breakpoint or the motion preference changes. */
    const onChange = () => {
      generation++;
      teardown();
      teardown = () => {};
      if (armed && mq.matches) void setup();
    };
    mq.addEventListener("change", onChange);

    /**
     * GSAP + ScrollTrigger cost real main-thread time on a phone (ScrollTrigger measures the page).
     * At load the CSS already shows the start state (--p: 0), so arm only when the visitor first
     * scrolls or interacts; this keeps that work out of page load. If the page opens part-way down,
     * the first refresh puts the instrument straight at the right progress.
     */
    const armEvents = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
    const arm = () => {
      if (armed) return;
      armed = true;
      armEvents.forEach((e) => window.removeEventListener(e, arm));
      if (mq.matches) void setup();
    };
    armEvents.forEach((e) => window.addEventListener(e, arm, { passive: true, once: true }));
    if (window.scrollY > 0) arm();

    return () => {
      armEvents.forEach((e) => window.removeEventListener(e, arm));
      mq.removeEventListener("change", onChange);
      generation++;
      teardown();
    };
  }, [triggerId, variant]);

  if (variant === "compact") {
    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${COMPACT.w} ${COMPACT.h}`}
        className="spine-instrument block h-auto w-full text-ink-soft"
        data-animate="true"
        data-locked="true"
        role="img"
        aria-label={label}
      >
        <line className="plumb" x1={COMPACT.cx} x2={COMPACT.cx} y1="6" y2="158" stroke="var(--color-blue)" strokeWidth="1" />
        <path className="plumb" d={`M${COMPACT.cx} 166 l-4 -8 q4 -3 8 0 z`} fill="var(--color-blue)" stroke="var(--color-blue)" />
        {compactV.map((v, i) => (
          <Vertebra key={i} v={v} cx={COMPACT.cx} />
        ))}
        <line x1="150" x2="150" y1="10" y2="158" stroke="currentColor" strokeOpacity="0.2" />
        <Dial cx={262} cy={132} r={78} needleFrom={-36} label />
        <text x="164" y="20" className="fill-current font-mono text-[10px] tracking-[0.08em]" opacity="0.8">
          FIG. 1 — ALIGNMENT
        </text>
        <LockMark x={218} y={158} />
      </svg>
    );
  }

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${FULL.w} ${FULL.h}`}
      className="spine-instrument block h-full max-h-[78svh] w-full text-ink-soft"
      data-animate="true"
      data-locked="true"
      role="img"
      aria-label={label}
    >
      {/* measurement ruler */}
      <g opacity="0.9">
        <line x1="28" x2="28" y1={FULL.top - 20} y2={FULL.bottom + 20} stroke="currentColor" strokeOpacity="0.3" />
        {Array.from({ length: 26 }, (_, i) => (
          <line key={i} x1="28" x2={i % 5 === 0 ? 42 : 35} y1={FULL.top - 20 + i * 20} y2={FULL.top - 20 + i * 20} stroke="currentColor" strokeOpacity={i % 5 === 0 ? 0.6 : 0.3} />
        ))}
        {[
          ["C", fullV[3].y],
          ["T", fullV[9].y],
          ["L", fullV[14].y],
        ].map(([t, y]) => (
          <text key={t as string} x="50" y={(y as number) + 6} className="fill-current font-mono text-[11px]" opacity="0.7">
            {t}
          </text>
        ))}
      </g>

      {/* plumb line */}
      <line x1={FULL.cx - 36} x2={FULL.cx + 36} y1="40" y2="40" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.25" />
      <circle cx={FULL.cx} cy="40" r="3" fill="var(--color-porcelain)" stroke="currentColor" strokeOpacity="0.7" />
      <line className="plumb" x1={FULL.cx} x2={FULL.cx} y1="43" y2="606" stroke="var(--color-blue)" strokeWidth="1" />
      <path className="plumb" d={`M${FULL.cx} 632 l-9 -18 q9 -7 18 0 z`} fill="var(--color-blue)" stroke="var(--color-blue)" />
      <text x={FULL.cx + 12} y="30" className="fill-current font-mono text-[11px] tracking-[0.08em]" opacity="0.75">
        PLUMB
      </text>

      {fullV.map((v, i) => (
        <Vertebra key={i} v={v} cx={FULL.cx} />
      ))}

      <Dial cx={350} cy={668} r={62} needleFrom={-38} label />
      <LockMark x={306} y={684} />

      <text x="28" y={FULL.h - 6} className="fill-current font-mono text-[10.5px] tracking-[0.08em]" opacity="0.75">
        FIG. 1 — ALIGNMENT · ILLUSTRATION
      </text>
    </svg>
  );
}
