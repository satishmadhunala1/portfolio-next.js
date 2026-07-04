"use client";

import { AnimatedSection } from "@/components/common/animated-section";
import { testimonials } from "@/config/testimonials";

export function TestimonialsMarquee() {
  const items = [...testimonials, ...testimonials];

  return (
    <AnimatedSection
      direction="up"
      className="my-16 space-y-10 py-12 md:my-20"
      id="testimonials"
    >
      <div className="container mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
        <h2 className="font-heading text-3xl leading-[1.1] sm:text-4xl md:text-5xl">
          Highlights
        </h2>
        <p className="max-w-[85%] text-muted-foreground sm:text-lg">
          What defines the quality of work I aim to deliver.
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />
        <div className="marquee-track flex w-max gap-4 py-2 hover:[animation-play-state:paused]">
          {items.map((item, index) => (
            <article
              key={`${item.author}-${index}`}
              className="premium-card w-[300px] shrink-0 rounded-2xl p-6 sm:w-[340px]"
            >
              <p className="text-sm leading-relaxed text-muted-foreground">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-border/50 pt-4">
                <p className="text-sm font-medium">{item.author}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
