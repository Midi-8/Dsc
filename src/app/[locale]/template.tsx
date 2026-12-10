"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";
import { LUXURY_EASE } from "@/components/ui/Reveal";

export default function LocaleTemplate({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0.94 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.24, ease: LUXURY_EASE }}
    >
      {children}
    </m.div>
  );
}
