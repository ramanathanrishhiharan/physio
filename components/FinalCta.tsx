import Image from "next/image";
import Link from "next/link";
import { BOOKING_HREF, finalCta } from "@/content/Home";

// Rotating text badge with an arrow button, linked to booking
function Badge() {
  return (
    <a href={BOOKING_HREF} aria-label={finalCta.primary} className="group relative grid size-28 shrink-0 place-items-center lg:size-32">
      <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute inset-0 size-full motion-safe:animate-[spin_18s_linear_infinite]">
        <defs>
          <path id="badge-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className="fill-forest-900 text-[10px] font-bold uppercase" textLength="284" lengthAdjust="spacing">
          <textPath href="#badge-circle">Book an appointment • Talk to our team •</textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-mint-400 text-2xl text-forest-950 transition-transform duration-300 group-hover:-rotate-45 group-hover:scale-110 lg:size-[4.5rem]">→</span>
    </a>
  );
}

// Side cards tilt away and tuck behind the centre card
const cards = [
  "z-0 -mr-6 translate-y-8 -rotate-[7deg] sm:-mr-10 lg:-mr-14 lg:translate-y-10",
  "z-10",
  "z-0 -ml-6 translate-y-8 rotate-[7deg] sm:-ml-10 lg:-ml-14 lg:translate-y-10",
];
const focus = ["object-left", "object-center", "object-right"];

export default function FinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-title"
      // --space   = the visible gap on both sides (above the heading, above the footer)
      // --overlap = how far the footer's rounded top overlaps this section (its negative top margin)
      className="section relative scroll-mt-20 overflow-x-clip bg-ffffff text-center [--overlap:2.5rem] [--space:4.5rem] lg:[--overlap:4rem] lg:[--space:7rem] pt-[var(--space)]! pb-[calc(var(--space)_+_var(--overlap))]!"
    >
      <div className="container-page">
        <h2 id="cta-title" className="mx-auto max-w-3xl font-sans text-title font-bold leading-tight tracking-tight">{finalCta.title}</h2>

        {/* Three photos fan out around the centre one */}
        <ul className="relative mx-auto mt-14 flex justify-center pb-10">
          {finalCta.photos.map((photo, i) => (
            <li key={photo.src} className={`relative w-[34vw] max-w-72 shrink-0 ${cards[i]}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sage-500 shadow-lg lg:rounded-[2rem]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 18rem, 34vw" className={`object-cover ${focus[i]}`} />
              </div>
              {i === 1 && (
                <div className="absolute -bottom-10 -right-12 hidden rounded-full bg-sand-100 p-1.5 sm:block lg:-right-16">
                  <Badge />
                </div>
              )}
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-14 max-w-2xl leading-7 text-ink-600 lg:mt-16">{finalCta.body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={BOOKING_HREF} className="btn btn-primary rounded-full">{finalCta.primary}</a>
          <Link href={finalCta.secondary.href} className="btn rounded-full border border-forest-900/30 hover:bg-forest-900/5">{finalCta.secondary.label}</Link>
        </div>
        <p className="mt-8 text-sm leading-6 text-ink-600">
          {finalCta.question}{" "}
          <Link href={finalCta.guide.href} className="font-bold text-forest-600 underline underline-offset-4 hover:text-forest-900">{finalCta.guide.label}</Link>
        </p>
      </div>
    </section>
  );
}