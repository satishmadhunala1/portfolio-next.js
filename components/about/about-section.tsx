"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { useEffect, useRef } from "react";

import { AnimatedSection } from "@/components/common/animated-section";
import { Projects } from "@/config/projects";
import { skills } from "@/config/skills";
import { easeOutExpo } from "@/lib/motion";

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest)}`;
      }
    });
    return unsubscribe;
  }, [spring]);

  return <span ref={ref}>0</span>;
}

const stats = [
  { label: "Years Exp.", value: 1 },
  { label: "Projects", value: Projects.length },
  { label: "Technologies", value: skills.length },
];

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable applications.",
  },
  {
    icon: Users,
    title: "User Focus",
    description: "Prioritizing experience in every interface.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing for speed and reliability.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Turning requirements into practical solutions.",
  },
];

export function AboutSection() {
  return (
    <AnimatedSection
      direction="up"
      className=""
      id="about"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
        <h2 className="font-heading text-2xl leading-tight sm:text-4xl md:text-5xl">
          About
        </h2>
        <p className="max-w-[40rem] text-sm text-muted-foreground sm:text-base md:text-lg">
          Full-stack developer passionate about creating exceptional digital
          experiences.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-5 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <motion.div
          className="premium-card space-y-5 rounded-2xl p-4 sm:space-y-6 sm:rounded-3xl sm:p-6 md:p-8"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
        >
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl">
            Crafting Digital Experiences
          </h3>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:space-y-4 sm:text-base">
            <p>
              I&apos;m a passionate full-stack developer with expertise in modern
              web technologies. With 1 year of experience, I specialize in
              building responsive, scalable applications that deliver exceptional
              user experiences.
            </p>
            <p>
              My approach combines technical expertise with creative
              problem-solving, ensuring that every project not only meets
              requirements but exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: easeOutExpo,
                }}
                className="rounded-2xl border border-border/50 bg-muted/20 p-3.5 sm:p-4"
              >
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-background sm:mb-3">
                  <item.icon className="h-4 w-4" />
                </div>
                <h4 className="font-heading text-sm">{item.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: 0.1 + index * 0.06,
                ease: easeOutExpo,
              }}
              className="premium-card flex min-h-[100px] flex-col justify-center rounded-2xl p-4 text-center sm:min-h-[120px] sm:p-6"
            >
              <p className="font-heading text-2xl sm:text-3xl md:text-4xl">
                <AnimatedCounter value={stat.value} />+
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:mt-2 sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
