"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { contributionsInterface } from "@/config/contributions";
import { easeOutExpo } from "@/lib/motion";

interface ContributionCardProps {
  contributions: contributionsInterface[];
}

export default function ContributionCard({
  contributions,
}: ContributionCardProps) {
  return (
    <div className="mx-auto grid grid-cols-1 items-stretch justify-center gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {contributions.map((contribution, id) => (
        <motion.div
          key={id}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: easeOutExpo }}
          className="h-full w-full min-w-0"
        >
          <Link
            href={contribution.link}
            target="_blank"
            className="block h-full w-full min-w-0"
          >
            <div className="premium-card relative flex h-full w-full flex-col rounded-2xl p-2 transition-shadow duration-300 hover:shadow-lg">
              <Icons.externalLink
                size={35}
                className="absolute bottom-3 right-3 z-10 h-8 w-8 cursor-pointer rounded-full border border-border/60 bg-background p-1.5 text-muted-foreground sm:h-10 sm:w-10 sm:p-2"
              />
              <div className="flex min-h-[170px] flex-grow flex-col justify-between rounded-md p-4 pb-12 sm:p-6 sm:pb-6">
                <div className="mb-4 flex min-w-0 flex-row items-start justify-between gap-2">
                  <h3 className="flex min-w-0 flex-1 items-center space-x-2 font-heading font-bold">
                    <Icons.gitRepoIcon
                      size={18}
                      className="flex-shrink-0 sm:h-5 sm:w-5"
                    />
                    <span className="min-w-0 truncate text-sm sm:text-base">
                      {contribution.repo}
                    </span>
                  </h3>
                  <Icons.gitBranch
                    size={18}
                    className="flex-shrink-0 sm:h-5 sm:w-5"
                  />
                </div>
                <div className="min-w-0 space-y-3 sm:space-y-4">
                  <p className="line-clamp-3 break-words text-xs text-muted-foreground sm:text-sm">
                    {contribution.contibutionDescription}
                  </p>
                  <p className="flex min-w-0 items-center space-x-2 text-xs text-muted-foreground sm:text-sm">
                    <Icons.gitOrgBuilding
                      size={14}
                      className="flex-shrink-0 sm:h-4 sm:w-4"
                    />
                    <span className="min-w-0 truncate">
                      {contribution.repoOwner}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
