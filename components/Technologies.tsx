import Link from "next/link";
import TechMotif from "@/components/TechMotif";
import { technologies } from "@/content/Home";

// Tile widths on desktop (12 columns): rows of 7+5, 5+7 and 6+6
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

export default function Technologies() {
  return (
    <section id="treatments" aria-labelledby="tech-title" className="section scroll-mt-20 bg-forest-900 text-white">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h2 id="tech-title" className="font-sans text-title font-bold leading-tight tracking-tight">{technologies.title}</h2>
          <p className="max-w-lg leading-7 text-white/75">{technologies.body}</p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {technologies.items.map((t, i) => (
            <li key={t.name} className={`group flex flex-col rounded-[2rem] bg-forest-800 p-3 transition-colors duration-300 hover:bg-[#274238] ${spans[i]}`}>
              {/* A small "monitor" showing how the treatment works */}
              <div className="h-44 overflow-hidden rounded-3xl bg-forest-950 bg-[radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:16px_16px] px-4 py-3">
                <TechMotif slug={t.slug} />
              </div>
              <div className="flex-1 p-4 pb-5 pt-6">
                <h3 className="font-sans text-2xl font-bold tracking-tight transition-colors group-hover:text-mint-400">{t.name}</h3>
                <p className="mt-2 max-w-md leading-7 text-white/70">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-mint-400 p-7 text-forest-950 lg:flex-row lg:items-center lg:p-9">
          <p className="max-w-2xl text-lg font-semibold leading-8">{technologies.note}</p>
          <Link href={technologies.cta.href} className="btn shrink-0 rounded-full bg-forest-900 text-white hover:bg-forest-600">{technologies.cta.label}</Link>
        </div>
      </div>
    </section>
  );
}