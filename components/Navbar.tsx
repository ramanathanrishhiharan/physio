"use client";

import { useEffect, useState } from "react";
import { BOOKING_HREF, navLinks } from "@/content/Home";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); // also correct after a refresh in the middle of the page
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The bar is solid after scrolling, and while the mobile menu is open
  const solid = scrolled || open;

  return (
    // -mb-20 pulls the page up under the bar, so the hero starts at the very top of the screen
    <header
  className={`sticky top-0 z-50 -mb-20 border-b text-sand-100 transition-colors duration-300 motion-reduce:transition-none before:pointer-events-none before:absolute before:inset-x-0 before:bottom-[calc(100%-2px)] before:h-24 before:bg-forest-900 ${
    solid ? "border-white/10 bg-forest-900" : "border-transparent bg-transparent"
  }`}
>
      <nav aria-label="Main" className="container-page flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3 font-display text-2xl font-semibold">
  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
    <Image src="/physio-tree-icon.svg" alt="" width={40} height={40} priority />
  </span>
  Physio Tree
</a>

        <ul className="hidden items-center gap-8 text-sm uppercase lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-mint-400">{link.label}</a>
            </li>
          ))}
        </ul>

        <a href={BOOKING_HREF} className="btn btn-primary hidden lg:inline-flex">Book an Appointment</a>

        <button
          type="button"
          className="btn btn-ghost lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-page absolute inset-x-0 bg-forest-900 pb-6 lg:hidden">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3">
              {link.label}
            </a>
          ))}
          <a href={BOOKING_HREF} className="btn btn-primary mt-3 w-full">Book an Appointment</a>
        </div>
      )}
    </header>
  );
}