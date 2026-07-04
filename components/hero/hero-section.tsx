"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import profileImg from "@/public/profile-img.png";

const titles = [
  "Full Stack Developer",
  "React Developer",
  "MERN Stack Developer",
  "Software Engineer",
];

const nameWords = siteConfig.authorName.split(" ");

export function HeroSection() {
  const [ready, setReady] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(titles[0]);
  const [deleting, setDeleting] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const parallaxX = useTransform(springX, [-200, 200], [-12, 12]);
  const parallaxY = useTransform(springY, [-200, 200], [-10, 10]);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const current = titles[titleIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next.length === current.length) {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else {
          const next = current.slice(0, displayText.length - 1);
          setDisplayText(next);
          if (next.length === 0) {
            setDeleting(false);
            setTitleIndex((prev) => (prev + 1) % titles.length);
          }
        }
      },
      deleting ? 35 : 70
    );
    return () => clearTimeout(timeout);
  }, [displayText, deleting, titleIndex, ready]);

  return (
    <section
      className="relative flex min-h-[min(100dvh,920px)] items-center justify-center overflow-hidden px-0 pb-12 pt-8 sm:pb-16 sm:pt-12 md:pb-20 md:pt-16"
      onMouseMove={(e) => {
        if (window.matchMedia("(pointer: fine)").matches) {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set(e.clientX - rect.left - rect.width / 2);
          mouseY.set(e.clientY - rect.top - rect.height / 2);
        }
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{ x: parallaxX, y: parallaxY }}
        className="pointer-events-none absolute inset-0 hidden sm:block"
      >
        <div className="absolute left-[10%] top-[16%] h-44 w-44 rounded-full bg-foreground/[0.035] blur-3xl" />
        <div className="absolute bottom-[16%] right-[8%] h-56 w-56 rounded-full bg-foreground/[0.04] blur-3xl" />
        <div className="absolute left-1/2 top-[28%] h-28 w-28 -translate-x-1/2 rounded-full border border-foreground/[0.05]" />
      </motion.div>

      <div className="container relative z-10 flex max-w-[64rem] flex-col items-center gap-4 text-center sm:gap-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-[11px] text-muted-foreground shadow-sm backdrop-blur-md sm:text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Open to Work
        </div>

        <div className="group relative mb-1 transition-transform duration-300 sm:mb-2 sm:hover:scale-[1.03] sm:hover:rotate-1">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-foreground/20 via-transparent to-foreground/10 opacity-60 blur-md" />
          <div className="relative mx-auto overflow-hidden rounded-full border-4 border-primary/80 p-1 shadow-xl">
            <Image
              src={profileImg}
              height={256}
              width={256}
              sizes="(max-width: 640px) 140px, 240px"
              className="h-32 w-32 rounded-full bg-primary object-cover sm:h-44 sm:w-44 md:h-52 md:w-52"
              alt={`${siteConfig.authorName} - Full-Stack Developer Portfolio`}
              priority
            />
            <span className="absolute bottom-2 right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background bg-emerald-500 sm:bottom-3 sm:right-3 sm:h-4 sm:w-4 md:bottom-4 md:right-4 md:h-5 md:w-5">
              <span className="sr-only">Available</span>
            </span>
          </div>
        </div>

        <h1 className="font-heading flex max-w-full flex-wrap justify-center gap-x-2 gap-y-1 px-1 text-[1.75rem] leading-tight tracking-tight min-[375px]:text-4xl sm:gap-x-3 sm:text-5xl md:text-6xl lg:text-7xl">
          {nameWords.map((word) => (
            <span key={word} className="inline-block">
              {word}
            </span>
          ))}
        </h1>

        <h2
          className="font-heading min-h-[1.75rem] max-w-full px-2 text-sm text-muted-foreground sm:min-h-[2.5rem] sm:text-xl md:text-2xl"
          aria-live="polite"
        >
          {displayText}
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-foreground/70" />
        </h2>

        <p className="mt-1 max-w-[42rem] px-1 text-sm leading-relaxed text-muted-foreground sm:mt-2 sm:text-base">
          I specialize in building modern and responsive web applications with
          cutting-edge technologies.
        </p>

        <div className="mt-6 flex w-full max-w-md flex-col items-stretch justify-center gap-3 px-1 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:px-0">
          <Link
            href="/resume"
            target="_blank"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full rounded-full px-8 shadow-md transition-transform hover:scale-[1.03] sm:w-auto"
            )}
            aria-label="View resume"
          >
            <Icons.post className="mr-2 h-4 w-4" /> Resume
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full rounded-full border-border/70 bg-background/50 px-8 backdrop-blur-sm transition-transform hover:scale-[1.03] sm:w-auto"
            )}
            aria-label={`Contact ${siteConfig.authorName}`}
          >
            <Icons.contact className="mr-2 h-4 w-4" /> Contact
          </Link>
        </div>

        <div className="mt-8 sm:mt-12">
          <Icons.chevronDown className="h-5 w-5 animate-pulse text-muted-foreground/70" />
        </div>
      </div>
    </section>
  );
}
