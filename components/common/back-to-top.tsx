"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import { easeOutExpo } from "@/lib/motion";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: easeOutExpo }}
        >
          <Button
            size="icon"
            variant="outline"
            aria-label="Back to top"
            className="h-10 w-10 rounded-full border-border/60 bg-background/70 shadow-lg backdrop-blur-md transition-transform hover:scale-105 sm:h-11 sm:w-11"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            <Icons.chevronDown className="h-4 w-4 rotate-180" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
