"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useInView, useScroll, useSpring, useTransform } from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [
  0.19, 1, 0.22, 1,
];

export const SCROLL_SPRING = {
  stiffness: 120,
  damping: 26,
  mass: 0.22,
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 14,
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
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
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
  // Observe the stationary outer mask so elements near the bottom of the page always trigger
  const maskRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(maskRef, { once: true, amount: "some" });

  return (
    <span ref={maskRef} className={`block overflow-hidden ${className}`}>
      <m.span
        className="block"
        initial={{ y: "105%", opacity: 0.15 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0.15 }}
        transition={{ duration: 0.88, delay, ease: LUXURY_EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

/**
 * Architectural horizontal hairline that draws smoothly left-to-right on scroll.
 */
export function DrawLine({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
      className={`h-[1px] w-full bg-line origin-left ${className}`}
    />
  );
}

/**
 * Curtain reveal (clip-path + blur-to-sharp + scale settle) paired with discreet scroll parallax.
 */
export function ImageReveal({
  children,
  className = "",
  parallax = true,
}: {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);

  const positionClass = className.includes("absolute") ? "" : "relative";

  return (
    <div
      ref={containerRef}
      className={`${positionClass} overflow-hidden ${className}`}
    >
      <m.div
        initial={{
          clipPath: "inset(6% 0% 0% 0%)",
          scale: 1.05,
          opacity: 0.9,
        }}
        whileInView={{
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          opacity: 1,
        }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.95, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        {parallax ? (
          <m.div
            style={{ y }}
            className="absolute -inset-y-[6%] inset-x-0 will-change-transform"
          >
            {children}
          </m.div>
        ) : (
          <div className="absolute inset-0">{children}</div>
        )}
      </m.div>
    </div>
  );
}

/**
 * Scroll-linked expanding frame: starts smaller and rounded, then smoothly opens
 * to full width as the user scrolls it into view.
 */
export function ScrollExpandImage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  const frameScale = useTransform(smoothProgress, [0, 1], [0.76, 1]);
  const frameRadius = useTransform(smoothProgress, [0, 1], [20, 0]);
  const innerScale = useTransform(smoothProgress, [0, 1], [1.14, 1]);

  return (
    <div ref={ref} className="w-full overflow-hidden">
      <m.div
        style={{ scale: frameScale, borderRadius: frameRadius }}
        className={`relative w-full overflow-hidden origin-center will-change-transform ${className}`}
      >
        <m.div
          style={{ scale: innerScale }}
          className="absolute inset-0 will-change-transform"
        >
          {children}
        </m.div>
      </m.div>
    </div>
  );
}

/**
 * Calm decelerating number counter triggered once on viewport entry.
 */
export function CountUp({
  to,
  suffix = "",
  durationMs = 1200,
}: {
  to: number;
  suffix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Cubic ease-out deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, to, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
