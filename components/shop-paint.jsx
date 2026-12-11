"use client";

import { useEffect, useId, useRef, useState } from "react";
import { setRollerColor } from "@/lib/cursor";
import { avatarSizes } from "@/lib/avatars";

// Un local sin color. Se pinta pasando el ratón o el dedo, o con un bote por servicio.
// Cada servicio tiene su color en toda la web.
const INK = "#17131f";
export const paints = {
  brand: "#ff8fb4",
  content: "#aa8cf5",
  seo: "#85ebba",
  web: "#5cc4f0",
  ux: "#ffd93b",
};

// Zona de cada parte [x, y, ancho, alto], para pintarla entera de una pasada.
const areas = {
  brand: [80, 90, 360, 142],
  content: [100, 240, 190, 125],
  seo: [26, 0, 478, 390],
  web: [418, 214, 96, 166],
};

const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };

// Las mismas formas sirven para el boceto (sin color) y para la capa pintada.
function Part({ name, color, sign }) {
  const fill = color ? paints[name] : "#ffffff";
  if (name === "brand")
    return (
      <g {...line}>
        <rect x="112" y="100" width="296" height="64" rx="12" fill={fill} />
        <text
          x="260"
          y="143"
          textAnchor="middle"
          fontSize="31"
          stroke="none"
          fill={color ? INK : "none"}
          className="font-display"
        >
          {sign}
        </text>
        {!color && <path d="M170 132 H350" strokeDasharray="14 12" fill="none" />}
        <path d="M96 180 H424 L440 212 H80 Z" fill={fill} />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${80 + i * 45} 212 q22.5 30 45 0 z`}
            fill={color && i % 2 === 0 ? paints.brand : "#ffffff"}
          />
        ))}
      </g>
    );
  if (name === "content")
    return (
      <g {...line}>
        <rect x="110" y="246" width="170" height="110" rx="8" fill={fill} />
        <g transform="rotate(-6 155 300)">
          <rect x="126" y="270" width="58" height="62" fill="#ffffff" />
          <rect x="132" y="276" width="46" height="38" fill={color ? "#ffd93b" : "#ffffff"} />
          <path d="M132 314 l16 -18 12 12 8 -8 10 14" fill="none" />
        </g>
        <g transform="rotate(5 232 300)">
          <rect x="202" y="268" width="58" height="62" fill="#ffffff" />
          <rect x="208" y="274" width="46" height="38" fill={color ? "#ff8fb4" : "#ffffff"} />
          <path d="M224 282 l18 11 -18 11 z" fill={color ? "#ffffff" : "none"} />
        </g>
      </g>
    );
  if (name === "seo")
    return (
      <g {...line}>
        <rect x="30" y="364" width="470" height="18" rx="9" fill={fill} />
        <path d="M260 68 C 232 40, 232 8, 260 8 C 288 8, 288 40, 260 68 Z" fill={fill} />
        <circle cx="260" cy="30" r="8" fill="#ffffff" />
      </g>
    );
  return (
    <g {...line}>
      <rect x="424" y="222" width="82" height="142" rx="14" fill="#ffffff" />
      <rect x="432" y="236" width="66" height="106" rx="5" fill={fill} />
      <path d="M440 252 H490 M440 266 H474" fill="none" />
      <rect x="440" y="280" width="50" height="30" rx="4" fill="#ffffff" />
      <path d="M446 326 H484" strokeWidth="9" stroke={color ? "#ffd93b" : INK} fill="none" />
    </g>
  );
}

const names = Object.keys(areas);

function Walls() {
  return (
    <g {...line}>
      <path d="M96 84 H424 V364 H96 Z" fill="#fdf6e5" />
      <path d="M84 84 H436" strokeWidth="8" fill="none" />
      <rect x="316" y="246" width="78" height="118" rx="39" ry="30" fill="#ffffff" />
      <circle cx="332" cy="310" r="4" fill={INK} />
    </g>
  );
}

// El mismo local, con las primeras `painted` partes en color.
export function MiniShop({ painted, sign }) {
  return (
    <svg viewBox="0 0 520 390" aria-hidden="true" className="mx-auto block h-auto w-full max-w-sm">
      <Walls />
      {names.map((name, i) => (
        <Part key={name} name={name} color={i < painted} sign={sign} />
      ))}
    </svg>
  );
}

export default function ShopPaint({ pots, hint, sign, label }) {
  const id = useId().replace(/:/g, "");
  const svg = useRef(null);
  const drag = useRef(null);
  const [full, setFull] = useState({});
  const [stroke, setStroke] = useState("");
  const [active, setActive] = useState(null);

  // Antes de elegir bote, el rodillo es amarillo.
  useEffect(() => setRollerColor("#fff0a6"), []);

  function pick(name) {
    setActive(name);
    setFull((f) => ({ ...f, [name]: true }));
    setRollerColor(paints[name]);
    document.documentElement.style.setProperty("--last-paint", paints[name]);
  }

  function point(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    return [Math.round(p.x), Math.round(p.y)];
  }

  function onDown(e) {
    const [x, y] = point(e);
    drag.current = { x, y, moved: false, part: e.target.closest("[data-part]")?.dataset.part };
    e.currentTarget.setPointerCapture(e.pointerId);
    setStroke((d) => `${d}M${x} ${y}l0 0`);
  }

  function onMove(e) {
    const d = drag.current;
    // Con ratón basta pasar por encima; con el dedo hay que arrastrar.
    if (!d && e.pointerType !== "mouse") return;
    const [x, y] = point(e);
    if (d) {
      if (!d.moved && Math.hypot(x - d.x, y - d.y) < 8) return;
      d.moved = true;
      setStroke((s) => `${s}L${x} ${y}`);
    } else {
      setStroke((s) => `${s}M${x} ${y}l0 0`);
    }
  }

  function onUp() {
    const d = drag.current;
    drag.current = null;
    // Un toque sin arrastrar pinta la parte entera.
    if (d && !d.moved && d.part) pick(d.part);
  }

  const [avatarW, avatarH] = avatarSizes.saludar;

  return (
    <div className="mx-auto w-full max-w-xl">
      <svg
        ref={svg}
        viewBox="0 0 520 390"
        role="img"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
        className="paint-area mx-auto block h-auto max-h-[48svh] w-full touch-pan-y select-none md:max-h-[calc(100svh-15rem)]"
      >
        <defs>
          <mask id={`${id}-brush`} maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="390">
            <path d={stroke} stroke="#fff" strokeWidth="54" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </mask>
          {names.map((name) => {
            const [x, y, w, h] = areas[name];
            return (
              <mask key={name} id={`${id}-${name}`} maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="390">
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="#fff"
                  className="roll"
                  data-on={full[name] ? "" : undefined}
                />
              </mask>
            );
          })}
        </defs>

        <Walls />

        {names.map((name) => (
          <g key={name} data-part={name}>
            <Part name={name} sign={sign} />
          </g>
        ))}
        {names.map((name) => (
          <g key={name} data-part={name} mask={`url(#${id}-${name})`}>
            <Part name={name} color sign={sign} />
          </g>
        ))}
        <g mask={`url(#${id}-brush)`} className="pointer-events-none">
          {names.map((name) => (
            <Part key={name} name={name} color sign={sign} />
          ))}
        </g>

        <image
          href="/avatar/saludar.png"
          x="14"
          y={372 - 150}
          width={(150 * avatarW) / avatarH}
          height="150"
        />
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {pots.map((pot) => (
          <button
            key={pot.key}
            type="button"
            aria-pressed={active === pot.key}
            onClick={() => pick(pot.key)}
            className="pot flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-2 text-sm font-extrabold aria-pressed:bg-[var(--paint)]"
            style={{ "--paint": paints[pot.key] }}
          >
            <span aria-hidden="true" className="size-3.5 rounded-full border-2 border-ink bg-[var(--paint)]" />
            {pot.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-[2.75rem] text-center text-sm font-semibold leading-snug text-ink/85">
        {pots.find((p) => p.key === active)?.text ?? hint}
      </p>
    </div>
  );
}
