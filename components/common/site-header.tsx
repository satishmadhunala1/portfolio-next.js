"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { GitHubStarBadge } from "@/components/common/github-star-badge";
import { MainNav } from "@/components/common/main-nav";
import { ModeToggle } from "@/components/common/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { routesConfig } from "@/config/routes";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border/50 bg-background/70 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-background/40 backdrop-blur-md"
      )}
    >
      <div
        className={cn(
          "container flex items-center justify-between gap-2 transition-all duration-300",
          scrolled ? "h-14 py-2" : "h-16 py-3 sm:h-18 sm:py-4 md:h-20 md:py-5"
        )}
      >
        <MainNav items={routesConfig.mainNav}>
          <div className="flex items-center gap-2 sm:gap-3">
            <GitHubStarBadge className="w-full justify-center" />
            <ModeToggle />
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "w-full rounded-full"
              )}
            >
              Contact
            </Link>
          </div>
        </MainNav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-3">
          <div className="hidden sm:block">
            <GitHubStarBadge />
          </div>
          <ModeToggle />
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden rounded-full px-3 sm:inline-flex lg:px-4"
            )}
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
