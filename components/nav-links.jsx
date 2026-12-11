"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import HomeLink from "@/components/home-link";

// Sección que está en el centro de la pantalla.
function useSection(ids, enabled) {
  const [section, setSection] = useState("");
  const key = ids.join();
  useEffect(() => {
    if (!enabled) return;
    function update() {
      const line = window.innerHeight * 0.45;
      const passed = key.split(",").filter((id) => document.getElementById(id)?.getBoundingClientRect().top < line);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setSection(atEnd ? key.split(",").at(-1) : (passed.at(-1) ?? ""));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key, enabled]);
  return section;
}

// Menú de pestañas de cinta. Cada sección tiene su color: la cinta de la actual queda pegada.
export default function NavLinks({ id, lang, links, className = "" }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const home = pathname === `/${lang}`;
  const section = useSection(links.map((l) => l.section).filter(Boolean), home);
  // El caso de estudio cuelga de Trabajo.
  const current = home ? section : pathname.includes("/modulos") ? "trabajo" : null;

  return (
    <nav className={className} aria-label="Principal">
      {links.map((link) => {
        const active = current === link.section;
        const Tag = link.section ? Link : HomeLink;
        return (
          <Tag
            key={link.href}
            href={link.href}
            aria-current={active ? "location" : undefined}
            className="group relative isolate whitespace-nowrap px-1 py-2 text-[0.72rem] font-extrabold min-[360px]:px-1.5 min-[360px]:text-[0.8rem] min-[380px]:px-2 min-[380px]:text-sm md:px-3.5 md:text-[0.95rem]"
          >
            <span
              aria-hidden="true"
              className="tape absolute inset-0 -z-10 -rotate-2 scale-x-0 opacity-0 transition duration-200 ease-out group-hover:scale-x-100 group-hover:opacity-45 group-focus-visible:scale-x-100 group-focus-visible:opacity-45"
              style={{ background: link.color }}
            />
            {active && (
              <motion.span
                layoutId={`nav-tape-${id}`}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                aria-hidden="true"
                className="tape absolute inset-0 -z-10"
                style={{ background: link.color, rotate: -2 }}
              />
            )}
            {link.label}
          </Tag>
        );
      })}
    </nav>
  );
}
