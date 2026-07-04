"use client";

import { Norican } from "next/font/google";
import Link from "next/link";
import * as React from "react";

import { siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/use-lock-body";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  items: any[];
  children?: React.ReactNode;
  onClose?: () => void;
}

const norican = Norican({
  weight: ["400"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

export function MobileNav({ items, children, onClose }: MobileNavProps) {
  useLockBody();

  return (
    <div
      className={cn(
        "fixed inset-0 top-14 z-50 h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain bg-background/95 p-4 pb-10 backdrop-blur-md animate-in fade-in-0 slide-in-from-top-2 sm:top-16 sm:h-[calc(100dvh-4rem)] sm:p-6 lg:hidden"
      )}
    >
      <div className="relative z-20 mx-auto grid max-w-lg gap-5 rounded-2xl border border-border/60 bg-popover p-4 text-popover-foreground shadow-lg sm:p-5">
        <Link
          href="/"
          onClick={onClose}
          className="flex min-w-0 items-center"
        >
          <span className={cn(norican.className, "truncate text-xl sm:text-2xl")}>
            {siteConfig.authorName}
          </span>
        </Link>
        <nav className="grid gap-1 text-sm">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.disabled ? "#" : item.href}
              onClick={onClose}
              className={cn(
                "flex w-full items-center rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-muted",
                item.disabled && "cursor-not-allowed opacity-60"
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        {children ? <div className="border-t border-border/50 pt-4">{children}</div> : null}
      </div>
    </div>
  );
}
