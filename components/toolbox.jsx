"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { Sticker } from "@/components/scrapbook";

// Colores del álbum: tapa delantera, tapa trasera y cinta con el nombre.
const tones = [
  { front: "#a9ddf6", back: "#5fb4dc", tape: "#ffd93b" },
  { front: "#ffb3cc", back: "#e8719c", tape: "#a9ddf6" },
  { front: "#a8f0cd", back: "#52c494", tape: "#ffb3cc" },
  { front: "#ffe56b", back: "#e0b71c", tape: "#c7b2fa" },
];

// Logos oficiales, con sus colores, en /public/logos.
const logos = {
  "Next.js": "nextjs-icon.svg",
  React: "react.svg",
  JavaScript: "javascript.svg",
  "Tailwind CSS": "tailwindcss-icon.svg",
  "shadcn/ui": "shadcn-ui.svg",
  GSAP: "gsap.svg",
  Motion: "motion.svg",
  Astro: "astro-icon.svg",
  Python: "python.svg",
  Canva: "canva.svg",
  CapCut: "capcut.png",
  "Cámara Canon": "canon.svg",
  "Canon camera": "canon.svg",
  "Google Business Profile": "google-business.png",
  "Google Analytics": "google-analytics.svg",
  "Google Workspace": "google-icon.svg",
  PayPal: "paypal.svg",
  Spaceship: "spaceship.svg",
  Vercel: "vercel-icon.svg",
};

// Carpeta de papel: los logos de las herramientas salen como recortes al verla y vuelven a guardarse al pulsarla.
function Folder({ group, tone, index }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      onViewportEnter={() => setOpen(true)}
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto flex w-full max-w-xs flex-col"
    >
      <ul className="relative flex flex-1 flex-wrap content-end justify-center gap-1.5 pb-1">
        {group.items.map((tool, i) => (
          <motion.li
            key={tool}
            initial={false}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 110 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 19, delay: index * 0.1 + i * 0.05 }}
            className="relative hover:z-10 focus-within:z-10"
          >
            <span
              tabIndex={open ? 0 : -1}
              className="peer grid size-11 place-items-center bg-white shadow-md shadow-ink/20 transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-3 focus-visible:outline-royal"
            >
              <Image src={`/logos/${logos[tool]}`} alt="" width={36} height={28} unoptimized className="h-7 w-9 object-contain" />
              <span className="sr-only">{tool}</span>
            </span>
            {/* Nombre en pequeño: se abre desde el centro mientras sube. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs font-bold text-white opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(0_50%_0_50%_round_6px)] peer-hover:translate-y-0 peer-hover:opacity-100 peer-hover:[clip-path:inset(0_0_0_0_round_6px)] peer-focus-visible:translate-y-0 peer-focus-visible:opacity-100 peer-focus-visible:[clip-path:inset(0_0_0_0_round_6px)] peer-focus:translate-y-0 peer-focus:opacity-100 peer-focus:[clip-path:inset(0_0_0_0_round_6px)]"
            >
              {tool}
            </span>
          </motion.li>
        ))}
      </ul>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="group relative block h-36 w-full text-left [perspective:700px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-royal"
      >
        <span aria-hidden="true" className="absolute left-0 top-0 h-8 w-2/5 rounded-t-xl" style={{ background: tone.back }} />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 top-4 rounded-b-xl rounded-tr-xl" style={{ background: tone.back }} />
        {/* Hojas que asoman del bolsillo. */}
        <span aria-hidden="true" className="absolute left-5 right-8 top-6 h-16 -rotate-2 bg-white" />
        <span aria-hidden="true" className="absolute left-9 right-4 top-7 h-16 rotate-2 bg-[#fffaf0] shadow-sm" />
        <span
          className={`absolute inset-x-0 bottom-0 flex h-26 origin-bottom items-center justify-center rounded-xl px-3 shadow-lg shadow-ink/15 transition-transform duration-300 ease-out group-hover:[transform:rotateX(-24deg)] ${open ? "[transform:rotateX(-14deg)]" : ""}`}
          style={{ background: tone.front }}
        >
          <span className="tape -rotate-2 px-4 py-2 text-center font-display text-lg leading-tight text-ink" style={{ background: tone.tape }}>
            {group.label}
          </span>
        </span>
      </button>
    </motion.div>
  );
}

export default function Toolbox({ groups, title }) {
  return (
    <>
      <div className="flex items-end justify-between gap-6">
        {title}
        <Sticker name="carpetas" rotate={3} className="w-20 shrink-0 md:w-24" />
      </div>
      <div className="mt-6 grid items-stretch gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group, i) => (
          <Folder key={group.label} group={group} tone={tones[i % tones.length]} index={i} />
        ))}
      </div>
    </>
  );
}
