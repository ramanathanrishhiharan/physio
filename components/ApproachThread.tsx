"use client";

import { useEffect, useRef, useState } from "react";
import { approach } from "@/content/Home";

// One colour per message, alternating sides like a chat
const bubbles = [
  "bg-forest-900 text-white",
  "bg-white text-forest-900",
  "bg-mint-400 text-forest-950",
  "bg-forest-600 text-white",
];

export default function ApproachThread() {
  const ref = useRef<HTMLOListElement>(null);
  const total = approach.steps.length;
  // Number of messages already delivered
  const [shown, setShown] = useState(0);
  const [started, setStarted] = useState(false);

  // Start once, when the thread scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setShown(total);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [total]);

  // Deliver one message at a time, with a pause for the typing dots
  useEffect(() => {
    if (!started || shown >= total) return;
    const timer = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 700 : 1300);
    return () => clearTimeout(timer);
  }, [started, shown, total]);

  return (
    <ol ref={ref} className="flex flex-col gap-4 sm:gap-5">
      {approach.steps.map((step, i) => {
        const delivered = i < shown;
        const typing = i === shown && started;
        const right = i % 2 === 1;
        return (
          <li
            key={step.title}
            className={`relative max-w-[92%] rounded-[1.75rem] p-6 transition-opacity duration-500 motion-reduce:transition-none sm:max-w-[85%] sm:p-7 ${bubbles[i]} ${right ? "self-end rounded-br-md" : "self-start rounded-bl-md"} ${delivered || typing ? "opacity-100" : "opacity-0"}`}
          >
            {typing && (
              <span aria-hidden="true" className="absolute left-7 top-1/2 flex -translate-y-1/2 gap-1.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-2.5 animate-bounce rounded-full bg-current opacity-60" style={{ animationDelay: `${d * 150}ms` }} />
                ))}
              </span>
            )}
            <div className={`transition-opacity duration-500 motion-reduce:transition-none ${delivered ? "opacity-100" : "opacity-0"}`}>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-current/15 text-sm font-bold">{i + 1}</span>
                <h3 className="font-sans text-2xl font-bold leading-snug tracking-tight">{step.title}</h3>
              </div>
              <p className="mt-3 max-w-md leading-7 opacity-85">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}