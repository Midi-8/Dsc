"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { LUXURY_EASE } from "@/components/ui/Reveal";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Voltar ao topo"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: LUXURY_EASE }}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 bg-ink text-white flex items-center justify-center shadow-lg hover:bg-gold transition-colors duration-200 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
        </m.button>
      )}
    </AnimatePresence>
  );
}
