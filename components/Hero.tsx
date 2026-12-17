import Image from "next/image";
import { BOOKING_HREF, hero } from "@/content/Home";

// Cards sit on a circle of radius R (in card widths), 14° apart.
// R = 5.05 matches the Aurain reference: neighbouring cards sit ~1.22 card widths apart.
const R = 5.05;
const arc = [-28, -14, 0, 14, 28].map((angle) => {
  const rad = (angle * Math.PI) / 180;
  return {
    angle,
    x: Number((R * Math.sin(rad)).toFixed(3)),
    y: Number((R * (1 - Math.cos(rad))).toFixed(3)),
  };
});

export default function Hero() {
  // Two photos for mobile (indexes into hero.photos)
  const mobilePhotos = [hero.photos[2], hero.photos[0]];

  return (
    <section
      id="home"
      // --card: card width. Sized so text + gaps + fan fit one screen (32rem = header, text block, padding)
      // --gap:  the ONE gap used above and below the curve (button → curve, curve → middle photo)
      className="relative isolate overflow-hidden bg-linear-to-b from-forest-900 from-15% via-[#4d665b] via-70% to-white text-white md:min-h-svh md:pb-4 md:[--card:min(14vw,clamp(7.5rem,calc((100svh-32rem)/2.7),12rem))] md:[--gap:clamp(2.5rem,calc(var(--card)*0.3),4rem)]"
    >
      {/* Fluted vertical stripes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] bg-[repeating-linear-gradient(90deg,transparent_0,rgb(255_255_255/0.05)_5.5rem,rgb(0_0_0/0.08)_5.5rem,transparent_6.5rem)]"
      />

      <div className="container-page pt-32 lg:pt-40">
        <div className="flex flex-col items-center text-center">
          <h1 className="mx-auto w-full max-w-5xl font-sans text-[2.5rem] font-bold uppercase leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mx-auto mt-5 w-full max-w-2xl text-[15px] leading-6 text-white/90 md:mt-7 md:text-base md:leading-7">
            {hero.body}
          </p>
          <a
            href={BOOKING_HREF}
            className="btn mt-7 gap-3 rounded-full bg-white uppercase text-forest-950 hover:bg-mint-200 md:mt-9"
          >
            {hero.primary} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* MOBILE: two side-by-side photos that slide apart on load */}
      <ul className="container-page mt-10 grid grid-cols-2 gap-4 pb-10 md:hidden">
        {mobilePhotos.map((photo) => (
          <li
            key={photo.src}
            className="hero-spread-m relative aspect-[4/5] overflow-hidden rounded-2xl bg-sage-500 shadow-md"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="50vw"
              className="object-cover"
              priority
            />
          </li>
        ))}
      </ul>

      {/* DESKTOP: the wrapper's top edge is the lowest point of the curve.
          mt = gap below the button, pt = gap above the middle photo. */}
      <div className="relative hidden md:mt-[var(--gap)] md:block md:pt-[var(--gap)]">
        {/* Curve: a large ellipse (about 6.8 × 6 card widths, like Aurain) whose bottom sits on the wrapper's top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[calc(var(--card)*6)] w-[calc(var(--card)*6.8)] -translate-x-1/2 -translate-y-full rounded-[50%] border-2 border-white/20"
        />

        <ul className="relative mx-auto h-[calc(var(--card)*2.1)]">
          {hero.photos.map((photo, i) => {
            const { angle, x, y } = arc[i];
            const distance = Math.abs(i - 2); // 0 = centre card, 2 = outermost
            return (
              <li
                key={photo.src}
                className="hero-spread absolute left-1/2 top-0 aspect-[3/4] w-[var(--card)] overflow-hidden rounded-xl bg-sage-500 shadow-lg shadow-black/20"
                style={{
                  // Centre card on top of the stack, outer cards start a little later
                  zIndex: 30 - distance * 10,
                  animationDelay: `${0.2 + distance * 0.1}s`,
                  transform: `translate(calc(-50% + var(--card) * ${x}), calc(var(--card) * ${y})) rotate(${angle}deg) scale(1)`,
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 192px, 14vw"
                  className="object-cover"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}