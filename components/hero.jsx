import ShopPaint from "@/components/shop-paint";
import { Words } from "@/components/text-motion";

// Portada: el texto entra palabra a palabra y se queda quieto; el juego va al lado.
export default function Hero({ eyebrow, title, subtitle, shop }) {
  return (
    <section className="bg-sky/70 px-6 py-8 md:flex md:min-h-[calc(100svh-4.25rem)] md:items-center md:py-4">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.1fr] md:gap-10">
        <div>
          <p className="mb-4 inline-block -rotate-2 rounded-full bg-pink px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-ink md:text-sm">
            {eyebrow}
          </p>
          <Words as="h1" bounce text={title} mark="colou?r" className="text-sticker text-balance font-display text-[2.7rem] leading-none text-white sm:text-6xl md:text-[length:clamp(2.6rem,min(5.4vw,10svh),5.2rem)]" />
          <Words text={subtitle} delay={0.9} className="mt-5 max-w-md text-lg font-medium text-ink/85" />
        </div>
        <ShopPaint {...shop} />
      </div>
    </section>
  );
}
