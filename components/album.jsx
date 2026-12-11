"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { areas, details } from "@/lib/work-detail";
import { Mark, SlideIn, Words } from "@/components/text-motion";

// Sitio de cada foto sobre la mesa, según cuántas hay y si la segunda es de móvil.
function places(photos) {
  if (photos.length === 1) return [{ left: "2%", top: "10%", width: "96%", rotate: -1.5 }];
  if (photos.length === 3)
    return [
      { left: "0%", top: "2%", width: "66%", rotate: -3 },
      { left: "44%", top: "30%", width: "55%", rotate: 4 },
      { left: "6%", top: "52%", width: "52%", rotate: 2 },
    ];
  return [
    { left: "0%", top: "8%", width: "80%", rotate: -3 },
    { left: "68%", top: "4%", width: "29%", rotate: 5 },
  ];
}

// Con el dedo solo se arrastra de lado, para que la página se pueda seguir bajando.
const coarse = "(pointer: coarse)";
function useTouch() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(coarse);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(coarse).matches,
    () => false,
  );
}

// Foto pegada con cinta: se agarra desde cualquier punto y se mueve por la mesa.
function Photo({ photo, spot, index, layer, label, alt, table, onFront }) {
  const reduce = useReducedMotion();
  const touch = useTouch();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  function onKey(e) {
    const step = { ArrowLeft: [x, -24], ArrowRight: [x, 24], ArrowUp: [y, -24], ArrowDown: [y, 24] }[e.key];
    if (!step) return;
    e.preventDefault();
    const [axis, by] = step;
    axis.set(Math.max(-120, Math.min(120, axis.get() + by)));
  }

  return (
    <motion.div
      className="absolute"
      style={{ left: spot.left, top: spot.top, width: spot.width, zIndex: layer }}
      initial={{ opacity: 0, scale: 1.25, rotate: spot.rotate * 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: spot.rotate }}
      viewport={{ once: true, margin: "-40px" }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 15, delay: index * 0.18 }}
    >
      <motion.button
        type="button"
        aria-label={label}
        drag={touch ? "x" : true}
        dragConstraints={table}
        dragElastic={0.15}
        dragMomentum={false}
        style={{ x, y }}
        onPointerDown={onFront}
        onFocus={onFront}
        onKeyDown={onKey}
        whileHover={reduce ? {} : { scale: 1.03 }}
        whileDrag={{ scale: 1.06 }}
        className="relative block w-full bg-white p-1.5 pb-4 shadow-xl shadow-ink/25 sm:p-2 sm:pb-6"
      >
        <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-[#ffd93b]/75" />
        <Image
          src={photo.src}
          alt={alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 768px) 460px, 80vw"
          draggable={false}
          className="h-auto w-full select-none"
        />
      </motion.button>
    </motion.div>
  );
}

// Las fotos de un proyecto sobre la mesa: la que se toca queda encima.
function Photos({ title, alt, photos, hint }) {
  const table = useRef(null);
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const spots = places(photos);

  return (
    <div ref={table} className="relative mx-auto aspect-[4/3] w-full max-w-[min(34rem,calc((100svh-8rem)*1.33))]">
      {photos.map((photo, i) => (
        <Photo
          key={photo.src}
          photo={photo}
          spot={spots[i]}
          index={i}
          layer={order.indexOf(i) + 1}
          label={`${title}: ${hint}`}
          alt={i === 0 ? alt : ""}
          table={table}
          onFront={() => setOrder((o) => [...o.filter((n) => n !== i), i])}
        />
      ))}
    </div>
  );
}

function WorkList({ lang, work, note }) {
  const text = lang === "es" ? 1 : 2;
  return (
    <>
      <dl className="mt-3 grid gap-1.5 [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:gap-1">
        {work.map((row, i) => (
          <SlideIn key={row[0]} index={i} className="grid grid-cols-[6.25rem_minmax(0,1fr)] items-baseline gap-2">
            <dt>
              <span className="inline-block -rotate-1 px-1.5 text-xs font-extrabold uppercase tracking-wide text-ink" style={{ background: areas[row[0]].color }}>
                {areas[row[0]][lang]}
              </span>
            </dt>
            <dd className="text-sm leading-snug text-ink">{row[text]}</dd>
          </SlideIn>
        ))}
      </dl>
      {note && (
        <p className="mt-2 text-sm font-bold text-ink">
          <span className="text-royal">{note[lang][0]}.</span> {note[lang][1]}
        </p>
      )}
    </>
  );
}

function Links({ links }) {
  if (!links) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-6 [@media(max-height:520px)]:mt-1">
      {links.map((link) => {
        const Tag = link.external ? "a" : Link;
        return (
          <Tag
            key={link.href}
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group inline-flex items-center gap-1 py-1 font-extrabold text-royal"
          >
            <span className="underline decoration-pink decoration-4 underline-offset-4">{link.label}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Tag>
        );
      })}
    </p>
  );
}

// Álbum de trabajo: una doble página por proyecto, con sus fotos y lo que se hizo en cada oficio.
export default function Album({ lang, items, title, hint, photoHint, also }) {
  const big = items.filter((p) => details[p.slug].photos);
  const small = items.filter((p) => !details[p.slug].photos);

  return (
    <section id="trabajo" className="scroll-mt-24 md:scroll-mt-16">
      <div className="bg-[color-mix(in_oklab,var(--last-paint,#ff8fb4)_26%,#fdf6e5)] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <Words as="h2" bounce text={title} className="font-display text-5xl leading-none text-royal md:text-6xl" />
          <Words text={hint} delay={0.2} className="mt-3 max-w-2xl text-lg font-semibold text-ink/80" />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
            {big.map((p, i) => (
              <li key={p.slug}>
                <a href={`#work-${p.slug}`} className="inline-block py-1 font-display text-2xl text-ink hover:text-royal">
                  <Mark color={details[p.slug].tint === "#fff2b8" ? "#ffd93b" : "#ff8fb4"} delay={0.4 + i * 0.12}>
                    {p.title}
                  </Mark>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {big.map((p, i) => {
        const d = details[p.slug];
        return (
          <article
            key={p.slug}
            id={`work-${p.slug}`}
            className="flex scroll-mt-24 items-center overflow-hidden px-6 py-10 md:min-h-[calc(100svh-4rem)] md:scroll-mt-16 md:py-4"
            style={{ background: d.tint }}
          >
            <div className={`mx-auto grid w-full max-w-6xl items-center gap-8 md:gap-10 ${i % 2 ? "md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : "md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"}`}>
              <div className={i % 2 ? "md:order-2" : ""}>
                <Photos title={p.title} alt={p.thumbnail?.alt ?? p.title} photos={d.photos} hint={photoHint} />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-royal">{p.kicker}</p>
                <Words as="h3" bounce text={p.title} className="font-display text-3xl leading-tight text-ink lg:text-4xl" />
                <Words text={p.summary} delay={0.15} className="mt-1 text-base font-medium leading-snug text-ink" />
                <WorkList lang={lang} work={d.work} note={d.note} />
                <Links links={p.links} />
              </div>
            </div>
          </article>
        );
      })}

      <div className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Words as="h3" bounce text={also} className="font-display text-4xl text-royal" />
          {small.map((p) => (
            <article
              key={p.slug}
              id={`work-${p.slug}`}
              className="mt-8 grid scroll-mt-24 gap-3 border-t-2 border-dashed border-ink/25 pt-6 md:scroll-mt-20 md:grid-cols-2 md:gap-10"
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-royal">{p.kicker}</p>
                <Words as="h3" text={p.title} className="font-display text-2xl leading-tight text-ink md:text-3xl" />
                <p className="mt-1 text-ink/85">{p.summary}</p>
              </div>
              <WorkList lang={lang} work={details[p.slug].work} note={details[p.slug].note} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
