import Image from "next/image";
import Link from "next/link";
import { patientPhotos, stories } from "@/content/Home";

// Each note sits at its own angle and position, like papers pinned to a board.
const notes = [
  { place: "lg:col-span-5 lg:col-start-1 lg:row-start-1", tilt: "-rotate-[1.5deg] lg:-rotate-2", tape: "bg-mint-400/70 -rotate-3" },
  { place: "lg:col-span-5 lg:col-start-7 lg:row-start-1 lg:mt-24", tilt: "rotate-[1.5deg] lg:rotate-2", tape: "bg-sage-500/60 rotate-2" },
  { place: "lg:col-span-6 lg:col-start-4 lg:row-start-2 lg:-mt-6", tilt: "-rotate-1", tape: "bg-mint-400/70 rotate-3" },
];

export default function PatientStories() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="section scroll-mt-20 overflow-x-clip">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="stories-title" className="font-sans text-title font-bold leading-tight tracking-tight">{stories.title}</h2>
          <p className="mt-5 leading-7 text-ink-600">{stories.body}</p>
          {/* Desktop: button under the description */}
          <Link href={stories.cta.href} className="btn btn-primary mt-8 hidden rounded-full lg:inline-flex">
            {stories.cta.label}
          </Link>
        </div>

        <ul className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
          {stories.items.map((story, i) => {
            const note = notes[i % notes.length];
            const photo = patientPhotos[story.name];
            return (
              <li key={story.name} className={`${note.place} ${note.tilt}`}>
                <article className="group relative rounded-[1.5rem] bg-[#fffcf4] p-7 pt-16 shadow-[0_24px_50px_-18px_rgb(25_42_35/0.35)] ring-1 ring-forest-900/10 transition duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none sm:p-9 sm:pt-16">
                  {/* Strip of tape holding the note */}
                  <span aria-hidden="true" className={`absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 ${note.tape}`} />

                  {/* Portrait: the patient's photo, or their initial until one is added */}
                  <div className="absolute -top-9 left-7 grid size-[4.75rem] place-items-center overflow-hidden rounded-full bg-forest-900 ring-4 ring-white sm:left-9">
                    {photo ? (
                      <Image src={photo} alt="" fill sizes="76px" className="object-cover" />
                    ) : (
                      <span aria-hidden="true" className="font-hand text-4xl font-bold leading-none text-mint-400">{story.name[0]}</span>
                    )}
                  </div>

                  <h3 className="font-hand text-5xl font-bold leading-none text-forest-900">{story.name}</h3>
                  <p className="mt-3 w-fit bg-linear-to-t from-mint-400/70 from-45% to-transparent to-45% text-sm font-semibold text-forest-900">{story.topic}</p>
                  <p className="mt-5 font-display text-lg leading-8 text-ink-600">{story.text}</p>
                  <Link href={story.href} className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-forest-600 underline decoration-mint-400 decoration-2 underline-offset-[6px] transition-colors hover:text-forest-900">
                    {story.cta}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </article>
              </li>
            );
          })}

          {/* Mobile and tablet: button after the cards */}
          <li className="flex justify-center lg:hidden">
            <Link href={stories.cta.href} className="btn btn-primary rounded-full">{stories.cta.label}</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}