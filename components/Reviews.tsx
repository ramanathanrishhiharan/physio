"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { reviews } from "@/content/Home";

export default function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [scroll, setScroll] = useState({ start: true, end: false, fill: 30 });

  // Keeps the arrows and the progress bar in step with the scroll position
  const sync = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScroll({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
      fill: el.scrollWidth ? ((el.scrollLeft + el.clientWidth) / el.scrollWidth) * 100 : 100,
    });
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  // Scroll by one card plus the gap
  const move = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20) });
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="section scroll-mt-20 overflow-x-clip bg-forest-950 text-white"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="reviews-title" className="font-sans text-title font-bold leading-tight tracking-tight">
              {reviews.title}
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-white/75">{reviews.body}</p>
          </div>

          {/* Mobile: score on the left, arrows on the right. Desktop: all on the right */}
          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <p className="inline-flex items-center gap-2 rounded-full bg-mint-400 px-4 py-2 text-sm font-bold text-forest-950 lg:mr-2">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {reviews.score}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={scroll.start}
                aria-label="Previous review"
                className="grid size-12 place-items-center rounded-full border border-white/25 transition duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-400 disabled:pointer-events-none disabled:opacity-30"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={scroll.end}
                aria-label="Next review"
                className="grid size-12 place-items-center rounded-full bg-mint-400 text-forest-950 transition duration-300 hover:bg-mint-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:pointer-events-none disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <ul
          ref={track}
          onScroll={sync}
          tabIndex={0}
          aria-label="Patient reviews"
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-3 outline-none [scrollbar-width:none] motion-safe:scroll-smooth sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {reviews.items.map((r) => (
            <li
              key={r.name}
              className="group relative flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] bg-forest-800 p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#274238] motion-reduce:transition-none sm:w-[26rem] lg:p-9"
            >
              {/* Faint oversized quote mark in the corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute -right-4 -top-4 size-36 fill-white/[0.04]"
              >
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
              </svg>

              <span
                aria-hidden="true"
                className="relative grid size-12 place-items-center rounded-2xl bg-mint-400 text-forest-950"
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-current">
                  <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                  <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                </svg>
              </span>

              {r.headline && (
                <h3 className="relative mt-6 font-sans text-xl font-bold leading-snug">{r.headline}</h3>
              )}
              <p className="relative mt-3 leading-7 text-white/80">{r.text}</p>

              <div className="relative mt-auto pt-8">
                <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-full bg-mint-400 font-bold text-forest-950"
                  >
                    {r.name[0]}
                  </span>
                  <p className="font-bold">{r.name}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Mobile: progress bar above the button. Desktop: button left, progress right */}
        <div className="mt-4 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href={reviews.cta.href} className="btn btn-ghost self-start rounded-full">
            {reviews.cta.label}
          </Link>
          <div aria-hidden="true" className="h-1 w-full overflow-hidden rounded-full bg-white/15 sm:max-w-xs">
            <div
              className="h-full rounded-full bg-mint-400 transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${scroll.fill}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}