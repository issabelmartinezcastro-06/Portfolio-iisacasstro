"use client";

import { motion, useReducedMotion } from "motion/react";

// Transición suave al cambiar de página.
export default function Template({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      // El estado inicial es igual en servidor y navegador; con movimiento reducido dura cero.
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
