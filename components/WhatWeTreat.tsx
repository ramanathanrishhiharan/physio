import Ribbon from "@/components/Ribbon";
import RollingNumber from "@/components/RollingNumber";
import { treat } from "@/content/Home";

export default function WhatWeTreat() {
  return (
    <section
      id="how-we-help"
      className="section scroll-mt-20 overflow-x-clip max-md:py-12!"
    >
      <div className="container-page grid items-center gap-6 lg:grid-cols-[auto_1fr] lg:gap-10">
        <p className="font-sans text-forest-600">
          <span className="block text-[clamp(5rem,26vw,9rem)] font-extrabold leading-none tracking-tighter lg:text-[8.5rem] xl:text-[12rem]">
            <RollingNumber value="1,000+" />
          </span>
          <span className="mt-2 block text-base font-semibold">patients cared for</span>
        </p>
        <div>
          <h2 className="font-sans text-title font-bold leading-tight tracking-tight">
            {treat.title}
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-ink-600 md:mt-5">{treat.body}</p>
        </div>
      </div>

      <Ribbon items={treat.conditions.map((c) => c.name)} />
    </section>
  );
}