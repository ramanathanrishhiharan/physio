import Image from "next/image";
import Link from "next/link";
import ApproachThread from "@/components/ApproachThread";
import { approach, BOOKING_HREF } from "@/content/Home";

// Tile colours and desktop grid positions, in the order of the numbers in Home.tsx
const tiles = [
  { color: "bg-forest-900/[0.07] text-forest-900", place: "lg:col-start-1 lg:row-start-1" },
  { color: "bg-forest-900/[0.07] text-forest-900", place: "lg:col-start-1 lg:row-start-2" },
  { color: "bg-forest-600 text-white", place: "lg:col-start-3 lg:row-start-1" },
  { color: "bg-forest-900 text-white", place: "lg:col-start-3 lg:row-start-2" },
];

function ApproachButtons({ className }: { className: string }) {
  return (
    <div className={`flex-col gap-3 sm:flex-row ${className}`}>
      <Link href={approach.guide.href} className="btn btn-primary rounded-full">{approach.guide.label}</Link>
      <a href={BOOKING_HREF} className="btn rounded-full border border-forest-900/30 hover:bg-forest-900/5">{approach.assessment}</a>
    </div>
  );
}

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section scroll-mt-20 bg-sand-100">
      <div className="container-page">
        {/* Heading stays in view on desktop while the conversation plays out beside it */}
        <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="approach-title" className="font-sans text-title font-bold leading-tight tracking-tight">{approach.title}</h2>
            <p className="mt-6 max-w-md leading-7 text-ink-600">{approach.body}</p>
            {/* Desktop buttons, under the paragraph */}
            <ApproachButtons className="mt-9 hidden lg:flex" />
          </div>
          <ApproachThread />
          {/* Mobile and tablet buttons, under the steps */}
          <ApproachButtons className="flex lg:hidden" />
        </div>

        <h3 className="mt-20 text-center font-sans text-title font-bold leading-tight tracking-tight">{approach.numbersTitle}</h3>

        {/* Phone: photo on top, then a 2 x 2 grid. Desktop: tiles left and right of a tall photo */}
        <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[34rem] lg:grid-cols-[1fr_2fr_1fr] lg:grid-rows-2">
          <div aria-hidden="true" className="relative order-first col-span-2 aspect-[4/3] overflow-hidden rounded-3xl bg-sage-500 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto">
            <Image src={approach.numbersImage} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          {approach.numbers.map((n, i) => (
            <div key={n.label} className={`flex min-h-44 flex-col justify-between rounded-3xl p-5 sm:p-7 ${tiles[i].color} ${tiles[i].place}`}>
              <dd className="order-1 font-sans text-4xl font-extrabold leading-none tracking-tighter sm:text-6xl lg:text-[clamp(2.75rem,4vw,4rem)]">{n.value}</dd>
              <dt className="order-2 mt-8 font-semibold sm:text-lg">{n.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}