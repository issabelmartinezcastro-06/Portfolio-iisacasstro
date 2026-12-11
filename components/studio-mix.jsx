"use client";

import { useState } from "react";

// El equipo como tres manchas de pintura que se mezclan. En el centro, quien llega.
const spots = {
  isabel: "left-[20%] top-0 items-start pt-[11%]",
  josh: "left-0 bottom-0 items-end justify-start pb-[14%] pl-[7%]",
  oswaldo: "right-0 bottom-0 items-end justify-end pb-[14%] pr-[5%]",
};

export default function StudioMix({ team, you, hint, children }) {
  const [active, setActive] = useState(team[0].key);
  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[auto_auto] md:gap-x-10">
      <div className="md:self-end">{children}</div>
      <div className="isolate mx-auto w-full max-w-[min(26rem,68svh)] md:col-start-2 md:row-span-2 md:row-start-1">
        <div className="relative aspect-square w-full">
          {team.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={active === p.key}
              onClick={() => setActive(p.key)}
              className={`absolute flex size-[60%] justify-center rounded-full border-2 border-ink/20 mix-blend-multiply transition-[border-color,border-width,scale] duration-200 hover:scale-[1.03] aria-pressed:border-4 aria-pressed:border-ink ${spots[p.key]}`}
              style={{ background: p.color }}
            >
              <span className="font-display text-xl text-ink sm:text-2xl">{p.short}</span>
            </button>
          ))}
          <span className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-white px-3 py-1 text-sm font-extrabold">
            {you}
          </span>
        </div>
      </div>
      <div className="md:self-start">
        <div className="grid" aria-live="polite">
          {team.map((p) => (
            <div key={p.key} className={`[grid-area:1/1] ${active === p.key ? "" : "invisible"}`}>
              <p className="font-display text-3xl leading-tight text-ink">{p.name}</p>
              <p className="mt-2 inline-block border-b-8 text-sm font-extrabold uppercase tracking-widest" style={{ borderColor: p.color }}>
                {p.role}
              </p>
              <p className="mt-3 max-w-md text-lg leading-snug text-ink/85">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-ink/60">{hint}</p>
      </div>
    </div>
  );
}
