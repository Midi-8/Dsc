"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function MaskedLine({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <m.span
        className="block"
        initial={{ y: "105%", opacity: 0.2 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}
