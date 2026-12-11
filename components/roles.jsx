"use client";

import { useState } from "react";
import { paints } from "@/components/shop-paint";

// Cada rol tiene el mismo color que su bote en la portada, y enseña en qué proyectos se ve.
export default function Roles({ roles, proofLabel, names }) {
  const [active, setActive] = useState(roles[0].key);

  function go(slug) {
    document.getElementById(`work-${slug}`)?.scrollIntoView();
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10">
      <div className="grid content-start gap-3">
        {roles.map((role) => (
          <button
            key={role.key}
            type="button"
            aria-pressed={active === role.key}
            onClick={() => setActive(role.key)}
            className="pot flex items-center gap-3 rounded-2xl border-2 border-ink bg-white px-4 py-3 text-left font-display text-xl leading-tight aria-pressed:bg-[var(--paint)] lg:text-2xl"
            style={{ "--paint": paints[role.key] }}
          >
            <span aria-hidden="true" className="size-4 shrink-0 rounded-full border-2 border-ink bg-[var(--paint)]" />
            {role.name}
          </button>
        ))}
      </div>
      <div className="grid">
        {roles.map((role) => (
          <div key={role.key} className={`[grid-area:1/1] ${active === role.key ? "" : "invisible"}`}>
            <ul className="grid gap-2 text-lg leading-snug text-ink">
              {role.does.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-ink"
                    style={{ background: paints[role.key] }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs font-extrabold uppercase tracking-widest text-royal">{proofLabel}</p>
            <p className="mt-1 flex flex-wrap gap-x-5">
              {role.proof.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => go(slug)}
                  className="py-1.5 text-left font-extrabold text-ink underline decoration-4 underline-offset-4"
                  style={{ textDecorationColor: paints[role.key] }}
                >
                  {names[slug]}
                </button>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
