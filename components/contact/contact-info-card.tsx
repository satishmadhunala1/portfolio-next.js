"use client";

import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/config/socials";
import { siteConfig } from "@/config/site";
import { easeOutExpo } from "@/lib/motion";

export function ContactInfoCard() {
  const [copied, setCopied] = useState(false);
  const email = siteConfig.email;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      className="premium-card h-fit w-full max-w-none rounded-2xl p-5 sm:max-w-sm sm:p-8 lg:ml-auto"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: easeOutExpo }}
    >
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/50 opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Available for Freelance
      </div>

      <h2 className="font-heading text-2xl tracking-tight">Get in touch</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Prefer email? Reach me directly and I&apos;ll get back to you shortly.
      </p>

      <div className="mt-6 rounded-xl border border-border/60 bg-muted/20 p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg border border-border/50 bg-background p-2">
            <Mail className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground">Email</p>
            <a
              href={`mailto:${email}`}
              className="block truncate text-sm font-medium transition-colors hover:text-foreground/80"
            >
              {email}
            </a>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1 rounded-full"
            onClick={copyEmail}
            aria-label="Copy email address"
          >
            {copied ? (
              <>
                <Check className="mr-2 h-3.5 w-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="mr-2 h-3.5 w-3.5" /> Copy email
              </>
            )}
          </Button>
          <Button asChild size="sm" className="flex-1 rounded-full">
            <a href={`mailto:${email}`}>
              <Icons.contact className="mr-2 h-3.5 w-3.5" /> Mail me
            </a>
          </Button>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {SocialLinks.map((item) => (
          <Link
            key={item.name}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            aria-label={item.name}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/60 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-sm"
          >
            <item.icon className="h-4 w-4" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
