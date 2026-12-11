"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Enlace a la portada. Si ya estás en ella, sube al principio.
export default function HomeLink({ href, onClick, ...props }) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (pathname !== href || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      {...props}
    />
  );
}
