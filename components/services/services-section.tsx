"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Layout,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { services } from "@/config/services";
import { easeOutExpo, staggerContainer } from "@/lib/motion";

const iconMap = {
  layout: Layout,
  server: Server,
  layers: Layers,
  api: Code2,
  palette: Palette,
  smartphone: Smartphone,
  sparkles: Sparkles,
  zap: Zap,
};

export function ServicesSection() {
  return (
    <AnimatedSection
      direction="up"
      className="container my-10 space-y-6 py-8 sm:my-14 sm:space-y-10 sm:py-12 md:my-20"
      id="services"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-2 text-center sm:space-y-3">
        <h2 className="font-heading text-2xl leading-tight sm:text-4xl md:text-5xl">
          Services
        </h2>
        <p className="max-w-[40rem] text-sm text-muted-foreground sm:text-base md:text-lg">
          Premium digital solutions crafted with precision and attention to
          detail.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {services.map((service) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap] || Layout;
          return (
            <motion.div
              key={service.title}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: easeOutExpo },
                },
              }}
              whileHover={{ y: -6 }}
              className="premium-card group rounded-2xl p-4 transition-shadow duration-300 hover:shadow-lg sm:p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-muted/40 transition-colors group-hover:border-foreground/20">
                <Icon className="h-5 w-5 text-foreground/80 transition-transform duration-300 group-hover:rotate-3" />
              </div>
              <h3 className="font-heading text-lg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </AnimatedSection>
  );
}
