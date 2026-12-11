import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/site";
import { Sticker } from "@/components/scrapbook";
import FooterName from "@/components/footer-name";

const social = [
  { label: "LinkedIn", href: contact.linkedin, paint: "#ffd93b" },
  { label: "GitHub", href: contact.github, paint: "#ff8fb4" },
];

// Pie de página: el avatar se sienta en el borde, justo después de la cinta de contacto.
export default function Footer({ lang, nav }) {
  const links = [
    { href: `/${lang}#trabajo`, label: nav.work },
    { href: `/${lang}#sobre-mi`, label: nav.about },
    { href: `/${lang}#estudio`, label: nav.studio },
    { href: `/${lang}#contacto`, label: nav.contact },
  ];

  return (
    <footer className="relative mt-28 bg-[#9ee0f9] px-6 pb-8 pt-14 text-ink">
      <Sticker name="sentada" bob={false} className="absolute -top-26 right-6 w-[5.5rem] md:right-[10%]" />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <FooterName name="Isabel Martínez Castro" />
          <ul className="flex flex-wrap gap-4">
            {social.map((item) => (
              <li key={item.label}>
                {/* Mismo botón que los botes de la portada: se levanta, se hunde y toma su color. */}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="pot group flex items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 text-lg font-extrabold text-ink hover:bg-[var(--paint)] focus-visible:bg-[var(--paint)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  style={{ "--paint": item.paint }}
                >
                  <span aria-hidden="true" className="size-4 rounded-full border-2 border-ink bg-[var(--paint)]" />
                  {item.label}
                  <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t-2 border-dashed border-ink/30 pt-5">
          <nav aria-label={lang === "es" ? "Pie de página" : "Footer"}>
            <ul className="flex flex-wrap gap-x-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 font-extrabold underline-offset-8 hover:underline hover:decoration-pink hover:decoration-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm font-semibold text-ink/75">© 2026 Isabel Martínez Castro</p>
        </div>
      </div>
    </footer>
  );
}
