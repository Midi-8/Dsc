"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";
import { LUXURY_EASE } from "@/components/ui/Reveal";

export default function LocaleTemplate({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: LUXURY_EASE }}
    >
      {children}
    </m.div>
  );
}
