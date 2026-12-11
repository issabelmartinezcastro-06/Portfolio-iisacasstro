"use client";

import { motion, useReducedMotion } from "motion/react";

// Las letras caen con el mismo rebote que los títulos y después se mecen en ola, como las pegatinas.
export default function FooterName({ name }) {
  const reduce = useReducedMotion();
  const words = name.split(" ");

  return (
    <p className="font-display text-4xl leading-none text-ink md:text-6xl">
      <span className="sr-only">{name}</span>
      <motion.span
        aria-hidden="true"
        initial="off"
        whileInView="on"
        viewport={{ amount: 0.5 }}
        transition={{ staggerChildren: reduce ? 0 : 0.05 }}
        className="flex flex-wrap gap-x-[0.25em]"
      >
        {words.map((word, w) => (
          <span key={word} className="flex">
            {Array.from(word, (letter, i) => {
              const order = words.slice(0, w).join("").length + i;
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  variants={{ off: { opacity: 0, y: "0.7em", rotate: 8 }, on: { opacity: 1, y: 0, rotate: 0 } }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 14 }}
                >
                  <motion.span
                    className="inline-block cursor-default"
                    animate={reduce ? undefined : { y: ["0em", "-0.22em", "0em"] }}
                    transition={{ duration: 0.9, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.6, delay: 1.4 + order * 0.07 }}
                    whileHover={reduce ? undefined : { rotate: -10, scale: 1.18, transition: { type: "spring", stiffness: 400, damping: 10 } }}
                  >
                    {letter}
                  </motion.span>
                </motion.span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </p>
  );
}
