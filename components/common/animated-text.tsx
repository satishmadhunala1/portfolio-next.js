"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

import { easeOutExpo } from "@/lib/motion";

interface AnimatedTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  /** Use scroll-triggered animation (default true for section headings) */
  once?: boolean;
  /** Animate on mount instead of scroll (hero content) */
  immediate?: boolean;
}

export const AnimatedText = ({
  children,
  delay = 0,
  className = "",
  as = "div",
  once = true,
  immediate = false,
}: AnimatedTextProps) => {
  const Component = motion[as];

  const animation = {
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.55,
      ease: easeOutExpo,
    },
  };

  if (immediate) {
    return (
      <Component
        initial={{ opacity: 0, y: 18 }}
        animate={animation}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, y: 22 }}
      whileInView={animation}
      viewport={{ once, margin: "-80px" }}
      className={className}
    >
      {children}
    </Component>
  );
};
