import Link from "next/link";
import { footer } from "@/content/Home";
import Image from "next/image";

const heading = "font-sans text-xl font-semibold text-white";
const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";

const icon = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const icons: Record<string, React.ReactNode> = {
  Instagram: (
    <svg {...icon}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
  ),
  Facebook: (
    <svg {...icon}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
  ),
  LinkedIn: (
    <svg {...icon}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
  ),
};

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={heading}>{title}</h2>
      <ul className="mt-5">
        {links.map((l) => (
          <li key={l.label} className="flex items-center gap-3">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-mint-400" />
            <Link href={l.href} className={link}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative -mt-12 rounded-t-[3rem] bg-forest-950 pt-20 text-white lg:-mt-16 lg:rounded-t-[4.5rem] lg:pt-32">
      <div className="container-page grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Image src="/physio-tree-logo.svg" alt={footer.name} width={144} height={144} className="mb-4" />
          <p className="mt-1 font-semibold text-mint-400">{footer.tagline}</p>
          <p className="mt-4 max-w-sm leading-7 text-white/75">{footer.description}</p>
          <ul className="mt-8 flex gap-3">
            {footer.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="grid size-11 place-items-center rounded-full bg-forest-800 text-mint-400 transition-colors hover:bg-mint-400 hover:text-forest-950">
                  {icons[s.label]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <LinkList title="Discover" links={footer.discover} />
        <LinkList title="How We Help" links={footer.help} />

        <div>
          <h2 className={heading}>Get in Touch</h2>
          <address className="mt-5 leading-7 text-white/75 not-italic">
            <p className="font-semibold text-white">Visit Us</p>
            {footer.address.map((line) => <span key={line} className="block">{line}</span>)}
            <p className="mt-4 font-semibold text-white">Call Us</p>
            <a href={footer.phone.href} className={link}>{footer.phone.label}</a>
            <p className="mt-2 font-semibold text-white">WhatsApp</p>
            <a href={footer.whatsapp.href} className={link}>{footer.whatsapp.label}</a>
          </address>
          <a href={footer.directions} className="btn btn-ghost mt-4 rounded-full">Get Directions</a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-white/60 lg:flex-row lg:justify-between">
          <p>© 2026 {footer.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5">
            {footer.legal.map((l) => (
              <li key={l.label}><Link href={l.href} className="py-1 hover:text-white">{l.label}</Link></li>
            ))}
            <li className="py-1">Website by Binory</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}