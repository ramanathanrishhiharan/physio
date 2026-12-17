"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { conditionImages, treat } from "@/content/Home";

// Temporary photos, used until a condition has its own
const fallback = ["/hero.png", "/hero3.png", "/hero4.png", "/hero5.png"];
const items = treat.conditions.map((c, i) => ({ ...c, image: conditionImages[c.slug] ?? fallback[i % fallback.length] }));
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function Details({ slug, name, text }: { slug: string; name: string; text: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 text-forest-950 shadow-xl lg:max-w-md lg:p-7">
      <p className="font-sans text-2xl font-bold tracking-tight lg:text-3xl">{name}</p>
      <p className="mt-2 leading-7 text-ink-600">{text}</p>
      <Link href={`/what-we-treat/${slug}`} className="group mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-forest-900 py-1.5 pl-5 pr-1.5 font-bold text-white transition-colors hover:bg-forest-600">
        Learn More
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-mint-400 text-forest-950 transition-transform duration-300 group-hover:-rotate-45">→</span>
      </Link>
    </div>
  );
}

function ExploreButtons({ className }: { className: string }) {
  return (
    <div className={`flex-col gap-3 sm:flex-row ${className}`}>
      <Link href="/what-we-treat" className="btn btn-primary rounded-full">Explore All Conditions</Link>
      <Link href="/services" className="btn btn-ghost rounded-full">Explore Our Services</Link>
    </div>
  );
}

export default function ConditionExplorer() {
  const [index, setIndex] = useState(0);
  const current = items[index];
  const select = (i: number, button: HTMLButtonElement) => {
    setIndex(i);
    // On phones, wait for the panels to finish moving, then keep the name in view
    setTimeout(() => button.scrollIntoView({ block: "nearest", behavior: "smooth" }), 500);
  };

  return (
    <section aria-labelledby="conditions-title" className="section relative isolate overflow-x-clip bg-forest-950 text-white">
      <Image src="/hero2.png" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      {/* Flat tint so the white text stays readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/60" />

      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 id="conditions-title" className="font-sans text-title font-bold tracking-tight">What we treat</h2>
            <p className="mt-3 text-white/75">Choose what’s bothering you.</p>
          </div>
          {/* Desktop buttons, beside the heading */}
          <ExploreButtons className="hidden lg:flex" />
        </div>

        <div className="relative mt-10 lg:min-h-[29.5rem]">
          <div className="lg:w-[41%] lg:rounded-[2rem] lg:bg-forest-950 lg:p-3">
            <div className="relative">
              {/* Highlight: same height as a row, so it moves by whole rows and stays centred */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 hidden h-16 rounded-full bg-mint-400 transition-transform duration-500 lg:block ${ease}`}
                style={{ transform: `translateY(${index * 100}%)` }}
              />
              <ul className="relative">
                {items.map((c, i) => {
                  const open = i === index;
                  return (
                    <li key={c.slug} className="border-b border-white/10 lg:border-0">
                      <h3 className="font-sans">
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={(e) => select(i, e.currentTarget)}
                          onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth >= 1024 && setIndex(i)}
                          className={`my-1 flex min-h-14 w-full scroll-mt-24 items-center justify-between gap-3 rounded-full px-5 text-left text-lg font-semibold transition-colors duration-300 lg:my-0 lg:h-16 lg:min-h-0 lg:text-xl ${open ? "bg-mint-400 text-forest-950 lg:bg-transparent" : "text-white/70 hover:text-white"}`}>
                          {c.name}
                          <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full transition duration-500 ${open ? "rotate-90 bg-forest-950 text-mint-400 lg:rotate-0" : "border border-white/15"}`}>→</span>
                        </button>
                      </h3>

                      {/* Phone panel: height animates open and closed */}
                      <div inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-500 lg:hidden ${ease} ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="overflow-hidden">
                          <div className="relative isolate my-3 flex min-h-96 flex-col justify-end overflow-hidden rounded-3xl p-3">
                            <Image src={c.image} alt="" fill sizes="90vw" className="-z-10 object-cover" />
                            <Details slug={c.slug} name={c.name} text={c.text} />
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Desktop stage: photos are layered so they can crossfade */}
          <div className="absolute inset-y-0 right-0 isolate hidden w-[56%] flex-col justify-end overflow-hidden rounded-3xl p-6 lg:flex">
            {items.map((c, i) => (
              <Image
                key={c.slug}
                src={c.image}
                alt=""
                fill
                sizes="40rem"
                className={`-z-10 object-cover transition duration-700 ${ease} ${i === index ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
              />
            ))}
            <div key={current.slug} className={`transition duration-500 starting:translate-y-6 starting:opacity-0 ${ease}`}>
              <Details slug={current.slug} name={current.name} text={current.text} />
            </div>
          </div>
        </div>

        {/* Mobile and tablet buttons, under the list */}
        <ExploreButtons className="mt-8 flex lg:hidden" />
      </div>
    </section>
  );
}