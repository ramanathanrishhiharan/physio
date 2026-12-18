import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { facilities, facilityImages } from "@/content/Home";

// Temporary photos, used until a facility has its own
const fallback = ["/hero3.png", "/hero4.png", "/hero5.png", "/hero.png", "/hero2.png", "/hero4.png"];

// Bento layout: tile sizes by position
const spans = [
  "sm:col-span-2 lg:row-span-2",
  "",
  "",
  "sm:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      // --head = height of the pinned header block on mobile
      // --gap  = space between header and last card once everything has scrolled free
      className="section scroll-mt-20 [--gap:3rem] [--head:13rem] max-sm:pb-16!"
    >
      <div
        // --tail = last card height (17rem) + --gap. Header and cards release at the same time
        style={{ "--tail": "calc(17rem + var(--gap))" } as CSSProperties}
        className="container-page max-sm:mb-[var(--tail)] max-sm:flex max-sm:flex-col"
      >
        {/* Mobile: pinned header. Full-width white backdrop so nothing shows beside it */}
        <div className="flex flex-col justify-between gap-6 max-sm:relative max-sm:sticky max-sm:top-20 max-sm:z-20 max-sm:h-[var(--head)] max-sm:justify-center max-sm:gap-4 max-sm:before:absolute max-sm:before:inset-y-0 max-sm:before:left-1/2 max-sm:before:-z-10 max-sm:before:w-screen max-sm:before:-translate-x-1/2 max-sm:before:bg-white lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 id="facilities-title" className="font-sans text-title font-bold leading-tight tracking-tight max-sm:text-2xl">
              {facilities.title}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-ink-600 max-sm:mt-2 max-sm:text-sm max-sm:leading-6">
              {facilities.body}
            </p>
          </div>
          {/* Desktop button, beside the heading */}
          <Link href={facilities.cta.href} className="btn btn-primary hidden shrink-0 rounded-full lg:inline-flex">
            {facilities.cta.label}
          </Link>
        </div>

        {/* Mobile: -mb pulls the list's end into the header's scroll area */}
        <ul className="mt-14 grid auto-rows-[17rem] gap-4 max-sm:mt-6 max-sm:-mb-[var(--tail)] max-sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[15rem]">
          {facilities.items.map((f, i) => (
            <li
              key={f.slug}
              style={{ "--i": i } as CSSProperties}
              className={`group relative isolate overflow-hidden rounded-[2rem] bg-sage-500 max-sm:sticky max-sm:top-[calc(5rem+var(--head)+0.5rem+var(--i)*1rem)] ${spans[i]}`}
            >
              <Image
                src={facilityImages[f.slug] ?? fallback[i % fallback.length]}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />
              {/* Soft dark fade instead of a white box, so the photo stays visible */}
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-950/90 via-forest-950/55 to-transparent px-5 pb-5 pt-16 text-white">
                <h3 className="font-sans text-lg font-bold leading-snug">{f.name}</h3>
                <p className="mt-1 text-sm leading-6 text-white/85">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile and tablet button, under the cards. Outside the box above so the sticky effect still works */}
      <div className="container-page pt-8 lg:hidden">
        <Link href={facilities.cta.href} className="btn btn-primary w-full rounded-full sm:w-auto">
          {facilities.cta.label}
        </Link>
      </div>
    </section>
  );
}