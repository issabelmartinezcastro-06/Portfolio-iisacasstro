"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";

// Movimiento del texto: entra una sola vez al aparecer en pantalla y después se queda quieto.
const tags = { p: motion.p, h1: motion.h1, h2: motion.h2, h3: motion.h3, span: motion.span };
const view = { once: true, margin: "0px 0px -8% 0px" };

// Palabra por palabra. Con `bounce`, los títulos caen con un pequeño rebote.
export function Words({ text, as = "p", bounce = false, delay = 0, mark, className = "", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = tags[as];
  const off = bounce ? { opacity: 0, y: "0.7em", rotate: 8 } : { opacity: 0, y: "0.5em", rotate: 0 };
  const spring = bounce ? { type: "spring", stiffness: 260, damping: 14 } : { duration: 0.4, ease: "easeOut" };
  return (
    <Tag
      className={className}
      initial="off"
      whileInView="on"
      viewport={view}
      transition={{ staggerChildren: reduce ? 0 : bounce ? 0.09 : 0.02, delayChildren: reduce ? 0 : delay }}
      {...rest}
    >
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <motion.span
            className="inline-block"
            variants={{ off, on: { opacity: 1, y: 0, rotate: 0, transition: reduce ? { duration: 0 } : spring } }}
          >
            {mark && new RegExp(mark, "i").test(word) ? <Mark delay={0.7}>{word}</Mark> : word}
          </motion.span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

// Brochazo que se pinta detrás de una palabra. Sin color propio, toma el último del local.
export function Mark({ children, color = "var(--last-paint, #ff8fb4)", delay = 0.2 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="box-decoration-clone bg-no-repeat"
      style={{ backgroundImage: `linear-gradient(${color}, ${color})`, backgroundPosition: "0 88%" }}
      initial={{ backgroundSize: "0% 0.42em" }}
      whileInView={{ backgroundSize: "100% 0.42em" }}
      viewport={view}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.span>
  );
}

// Fila que entra desde un lado, en cadena.
export function SlideIn({ children, index = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={view}
      transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.15 + index * 0.09, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
