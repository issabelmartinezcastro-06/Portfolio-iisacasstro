"use client";

import { useState } from "react";
import { MiniShop } from "@/components/shop-paint";
import { Words } from "@/components/text-motion";

// El método con un tirador: en cada paso el local de la portada gana un color más.
// El punto se mueve libre mientras se arrastra y se coloca en el paso más cercano al soltarlo.
export default function Method({ title, hint, steps, sign }) {
  const [value, setValue] = useState(0);
  const last = steps.length - 1;
  const step = Math.round(value / 100);
  const go = (i) => setValue(Math.max(0, Math.min(last, i)) * 100);

  function onKey(e) {
    const to = { ArrowLeft: step - 1, ArrowDown: step - 1, ArrowRight: step + 1, ArrowUp: step + 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  }

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
      <div>
        <Words as="h3" bounce text={title} className="font-display text-3xl text-royal md:text-4xl" />
        {/* Cada nombre queda justo encima del punto donde para el tirador (de 40 px de ancho). */}
        <div className="relative mt-5 h-8">
          {steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              aria-current={i === step ? "step" : undefined}
              className="absolute top-0 whitespace-nowrap py-1 text-[0.75rem] font-extrabold text-ink/65 aria-[current]:text-ink sm:text-base"
              style={
                i === 0
                  ? { left: 0 }
                  : i === last
                    ? { right: 0 }
                    : { left: `calc(20px + (100% - 40px) * ${i / last})`, translate: "-50% 0" }
              }
            >
              {s.title}
            </button>
          ))}
        </div>
        <input
          type="range"
          min="0"
          max={last * 100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          onPointerUp={() => go(step)}
          onPointerCancel={() => go(step)}
          onKeyDown={onKey}
          aria-label={title}
          aria-valuetext={steps[step].title}
          className="slider block w-full"
          style={{ "--fill": `${(value / (last * 100)) * 100}%` }}
        />
        <div className="mt-3 grid">
          {steps.map((s, i) => (
            <p key={s.title} className={`text-lg leading-snug text-ink [grid-area:1/1] ${i === step ? "" : "invisible"}`}>
              {s.text}
            </p>
          ))}
        </div>
        <p className="mt-2 text-xs font-semibold text-ink/60">{hint}</p>
      </div>
      <MiniShop painted={step + 1} sign={sign} />
    </div>
  );
}
