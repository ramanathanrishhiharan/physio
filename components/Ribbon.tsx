"use client";

import { Fragment, useEffect, useRef } from "react";

// Smooth sine-like wave: crests near x=257 and x=1247, trough near x=752.
// The viewBox height below is cropped to the curve, so no empty space is left under it.
const wave = "M-238 235 C -40 235 59 60 257 60 S 554 235 752 235 S 1049 60 1247 60 S 1544 235 1742 235";
const COPIES = 3;
const SPEED = 60; // SVG units per second

export default function Ribbon({ items }: { items: string[] }) {
  const textRef = useRef<SVGTextElement>(null);
  const pathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 48rem)");
    let frame = 0;
    let start: number | null = null;

    const move = (time: number) => {
      start ??= time;
      // Only animate the wave when it is visible (not on phones)
      if (wide.matches) {
        // Width of one copy; wrapping at this point makes the loop seamless
        const length = (textRef.current?.getComputedTextLength() ?? 0) / COPIES;
        if (length) {
          const offset = -((((time - start) / 1000) * SPEED) % length);
          pathRef.current?.setAttribute("startOffset", String(offset));
        }
      }
      frame = requestAnimationFrame(move);
    };

    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div aria-hidden="true">
      {/* Mobile: straight ribbon */}
      <div className="mt-4 overflow-hidden bg-mint-400 py-3 md:hidden">
        <div className="flex w-max animate-[ribbon_20s_linear_infinite] motion-reduce:animate-none">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 whitespace-nowrap text-base font-semibold text-forest-950">
              {[...items, ...items].map((item, i) => (
                <Fragment key={i}>
                  <span>{item}</span>
                  <span className="px-4 text-white">•</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tablet and desktop: wave */}
      <svg
        viewBox="0 0 1440 296"
        className="relative left-1/2 mt-12 hidden w-full min-w-[60rem] -translate-x-1/2 md:block"
      >
        <path id="ribbon" d={wave} fill="none" stroke="var(--color-mint-400)" strokeWidth="66" />
        <text ref={textRef} className="fill-forest-950 text-2xl font-semibold" dominantBaseline="middle">
          <textPath ref={pathRef} href="#ribbon">
            {Array.from({ length: COPIES }, (_, copy) =>
              items.map((item) => (
                <Fragment key={`${copy}-${item}`}>
                  <tspan>{item}</tspan>
                  <tspan className="fill-white">{"\u00a0\u00a0\u00a0•\u00a0\u00a0\u00a0"}</tspan>
                </Fragment>
              ))
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}