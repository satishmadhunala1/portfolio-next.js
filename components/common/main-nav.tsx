"use client";

import { motion } from "framer-motion";
import { Norican } from "next/font/google";
import Link from "next/link";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { MobileNav } from "@/components/common/mobile-nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MainNavProps {
  items?: any[];
  children?: React.ReactNode;
}

const norican = Norican({
  weight: ["400"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export function MainNav({ items, children }: MainNavProps) {
  const segment = useSelectedLayoutSegment();
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setShowMobileMenu(false);
  }, [pathname]);

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4 lg:gap-8">
      <Link href="/" className="group min-w-0 shrink">
        <span
          className={cn(
            norican.className,
            "block truncate text-xl transition-opacity group-hover:opacity-80 sm:text-2xl"
          )}
        >
          <span className="sm:hidden">Satish</span>
          <span className="hidden sm:inline">{siteConfig.authorName}</span>
        </span>
      </Link>

      {items?.length ? (
        <nav className="hidden items-center gap-0.5 lg:flex">
          {items.map((item, index) => {
            const active = item.href.startsWith(`/${segment}`);
            return (
              <div key={index} className="relative">
                <Link
                  href={item.disabled ? "#" : item.href}
                  className={cn(
                    "relative whitespace-nowrap px-2.5 py-2 text-sm font-medium transition-colors xl:px-3",
                    active
                      ? "text-foreground"
                      : "text-foreground/60 hover:text-foreground/90",
                    item.disabled && "cursor-not-allowed opacity-80"
                  )}
                >
                  <span className="nav-link-underline">{item.title}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-foreground"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>
      ) : null}

      <button
        className="ml-auto flex items-center gap-1.5 rounded-lg border border-border/60 px-2.5 py-1.5 text-sm lg:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
        aria-label="Toggle menu"
        aria-expanded={showMobileMenu}
      >
        {showMobileMenu ? (
          <Icons.close className="h-4 w-4" />
        ) : (
          <Icons.menu className="h-4 w-4" />
        )}
        <span className="font-medium">Menu</span>
      </button>

      {showMobileMenu && items && (
        <MobileNav items={items} onClose={() => setShowMobileMenu(false)}>
          {children}
        </MobileNav>
      )}
    </div>
  );
}
