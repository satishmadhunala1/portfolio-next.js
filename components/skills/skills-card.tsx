"use client";

import { motion } from "framer-motion";

import Rating from "@/components/skills/rating";
import {
  SkillCategory,
  skillCategories,
  skills as allSkills,
  featuredSkills,
  skillsInterface,
} from "@/config/skills";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SkillsCardProps {
  featured?: boolean;
  grouped?: boolean;
}

function SkillItem({ skill, index }: { skill: skillsInterface; index: number }) {
  const progress = (skill.rating / 5) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: easeOutExpo }}
      whileHover={{ y: -4 }}
      className="premium-card group relative min-w-0 overflow-hidden rounded-2xl p-4 transition-shadow duration-300 hover:shadow-lg sm:p-5"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-2xl ring-1 ring-foreground/10" />
      </div>
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="rounded-xl border border-border/60 bg-muted/30 p-3 transition-transform duration-300 group-hover:rotate-3">
            <skill.icon size={28} />
          </div>
          <span className="rounded-full border border-border/50 px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
            {skill.category}
          </span>
        </div>
        <div className="space-y-2">
          <h3 className="font-heading text-lg">{skill.name}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {skill.description}
          </p>
          <Rating stars={skill.rating} />
          <div className="pt-1">
            <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
              <span>Proficiency</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-foreground/70"
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsCard({
  featured = false,
  grouped = false,
}: SkillsCardProps) {
  const skills = featured ? featuredSkills : allSkills;

  if (!grouped) {
    return (
      <div className="mx-auto grid grid-cols-1 justify-center gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {skills.map((skill, id) => (
          <SkillItem key={skill.name} skill={skill} index={id} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {skillCategories.map((category: SkillCategory) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category
        );
        if (!categorySkills.length) return null;
        return (
          <div key={category} className="space-y-4">
            <h3
              className={cn(
                "font-heading text-xl text-foreground/90 md:text-2xl"
              )}
            >
              {category}
            </h3>
            <div className="mx-auto grid grid-cols-1 justify-center gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {categorySkills.map((skill, id) => (
                <SkillItem key={skill.name} skill={skill} index={id} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
