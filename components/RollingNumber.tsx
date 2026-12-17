"use client";

import { useEffect, useRef, useState } from "react";

// Each digit column is a reel of 0-9 twice. It spins one full turn and lands on its digit.
const REEL = Array.from({ length: 20 }, (_, i) => i % 10);

export default function RollingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);

  // Start rolling the first time the number is mostly on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setRolled(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRolled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let column = 0; // counts digit columns, for the left-to-right stagger

  return (
    <span ref={ref} className="inline-flex">
      {/* Screen readers get the real number once, not the spinning reels */}
      <span className="sr-only">{value}</span>

      <span aria-hidden="true" className="flex">
        {value.split("").map((char, i) => {
          // Commas, plus signs and so on stay still
          if (!/\d/.test(char)) return <span key={i}>{char}</span>;

          const digit = Number(char);
          const delay = column++ * 120;

          return (
            <span key={i} className="relative inline-block overflow-x-visible overflow-y-clip">
              {/* Invisible copy of the final digit: gives the column its exact width and height */}
              <span className="invisible">{char}</span>

              <span
                className="absolute left-0 top-0 flex flex-col transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  transform: rolled ? `translateY(-${10 + digit}em)` : "translateY(0)",
                  transitionDelay: `${delay}ms`,
                }}
              >
                {REEL.map((d, k) => (
                  <span key={k} className="block h-[1em] leading-none">
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}