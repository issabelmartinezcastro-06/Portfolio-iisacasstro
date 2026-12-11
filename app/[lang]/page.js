import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getProject } from "@/lib/projects";
import Hero from "@/components/hero";
import Album from "@/components/album";
import Toolbox from "@/components/toolbox";
import { Words } from "@/components/text-motion";
import Roles from "@/components/roles";
import Method from "@/components/method";
import StudioMix from "@/components/studio-mix";
import ContactSection from "@/components/contact-section";
import { Sticker } from "@/components/scrapbook";

const section = "scroll-mt-24 px-6 py-16 md:scroll-mt-16";
const title = "font-display text-5xl leading-none text-royal md:text-6xl";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const stl = getProject("stl");

  // STL toma su miniatura y sus enlaces de los datos del caso de estudio.
  const work = t.work.items.map((item) =>
    item.slug === "stl"
      ? {
          ...item,
          thumbnail: stl.thumbnail,
          links: [
            { label: t.work.view, href: `/${lang}/modulos/${stl.slug}` },
            { label: stl.links[0].label[lang], href: stl.links[0].href, external: true },
          ],
        }
      : item,
  );
  const tools = t.about.tech.map((group) => ({ label: group.label, items: group.items }));
  const names = Object.fromEntries(work.map((p) => [p.slug, p.title]));

  return (
    <>
      <Hero {...t.hero} />

      <Album
        lang={lang}
        items={work}
        title={t.work.title}
        hint={t.work.hint}
        photoHint={t.work.photoHint}
        also={t.work.also}
      />

      <section id="sobre-mi" className={`${section} bg-sky/30`}>
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-6">
            <Words as="h2" bounce text={t.about.title} className={title} />
            <Sticker name="laptop" rotate={-2} className="w-28 shrink-0 md:w-32" />
          </div>
          <div className="mb-14 mt-6 grid gap-4 text-lg font-medium leading-relaxed text-ink md:grid-cols-2 md:gap-10">
            {t.about.bio.map((paragraph) => (
              <Words key={paragraph} text={paragraph} />
            ))}
          </div>

          <Words as="h3" bounce text={t.about.rolesTitle} className="mb-5 font-display text-3xl text-royal md:text-4xl" />
          <Roles roles={t.about.roles} proofLabel={t.about.proof} names={names} />

          <div className="mt-16">
            <Method title={t.about.methodTitle} hint={t.about.methodHint} steps={t.about.method} sign={t.hero.shop.sign} />
          </div>

          <div className="mt-16">
            <Toolbox groups={tools} title={<Words as="h3" bounce text={t.about.techTitle} className="font-display text-3xl text-royal md:text-4xl" />} />
          </div>
        </div>
      </section>

      <section id="estudio" className={`${section} bg-mint/30`}>
        <div className="mx-auto max-w-6xl">
          <StudioMix team={t.studio.team} you={t.studio.you} hint={t.studio.hint}>
            <Words as="h2" bounce text={t.studio.name} className={title} />
            <Words text={t.studio.statement} delay={0.2} className="mt-4 text-xl font-bold leading-snug text-ink" />
          </StudioMix>
          <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.studio.services.map((service) => (
              <div key={service.title} className="border-t-2 border-dashed border-ink/30 pt-3">
                <dt className="font-display text-2xl text-ink">{service.title}</dt>
                <dd className="mt-1 leading-snug text-ink/85">{service.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8">
            <a
              href="https://tentwright.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-lg font-extrabold text-royal underline decoration-pink decoration-4 underline-offset-8"
            >
              {t.studio.link} ↗
            </a>
          </p>
        </div>
      </section>

      <ContactSection c={t.contact} />
    </>
  );
}
