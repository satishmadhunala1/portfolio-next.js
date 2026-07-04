"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { SocialLinks } from "@/config/socials";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn("border-t border-border/50", className)}>
      <div className="container flex flex-col items-center justify-between gap-5 py-8 text-center sm:gap-6 sm:py-10 md:flex-row md:py-12 md:text-left">
        <div className="min-w-0 max-w-full">
          <p className="font-heading text-base sm:text-lg">
            {siteConfig.authorName}
          </p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Full-Stack Developer · Hyderabad, India
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-2 inline-block max-w-full break-all text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {SocialLinks.map((item, ind) => (
            <CustomTooltip icon={item.icon} text={item.username} key={ind}>
              <motion.div whileHover={{ y: -2, rotate: 3 }}>
                <Link
                  href={item.link}
                  target="_blank"
                  className={cn(
                    buttonVariants({
                      variant: "ghost",
                      size: "sm",
                    }),
                    "h-10 w-10 rounded-full border border-border/50 p-2"
                  )}
                  aria-label={item.name}
                >
                  <item.icon className="h-5 w-5" />
                </Link>
              </motion.div>
            </CustomTooltip>
          ))}
        </div>

        <Link
          href="/resume"
          target="_blank"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "rounded-full"
          )}
        >
          <Icons.post className="mr-2 h-4 w-4" />
          Resume
        </Link>
      </div>
    </footer>
  );
}
