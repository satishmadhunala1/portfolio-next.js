"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { ProjectInterface } from "@/config/projects";
import { easeOutExpo } from "@/lib/motion";

interface ProjectCardProps {
  project: ProjectInterface;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  const duration = `${new Date(project.startDate).getFullYear()} – ${new Date(project.endDate).getFullYear()}`;

  return (
    <motion.div
      className="premium-card group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: easeOutExpo }}
    >
      {featured && (
        <span className="absolute left-3 top-3 z-20 rounded-full border border-border/60 bg-background/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide backdrop-blur-md sm:left-4 sm:top-4 sm:px-2.5 sm:py-1">
          Featured
        </span>
      )}

      <div className="relative h-44 w-full overflow-hidden sm:h-[210px]">
        <Image
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          src={project.companyLogoImg}
          alt={project.companyName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        <div className="absolute inset-x-0 bottom-0 hidden bg-background/80 p-3 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 md:block">
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild size="sm" className="rounded-full">
              <Link href={`/projects/${project.id}`}>View Project</Link>
            </Button>
            {project.githubLink && (
              <Button asChild size="sm" variant="outline" className="rounded-full">
                <Link href={project.githubLink} target="_blank" rel="noreferrer">
                  <Icons.gitHub className="mr-1 h-3.5 w-3.5" />
                  GitHub
                </Link>
              </Button>
            )}
            {project.websiteLink && (
              <Button asChild size="sm" variant="outline" className="rounded-full">
                <Link href={project.websiteLink} target="_blank" rel="noreferrer">
                  <Icons.externalLink className="mr-1 h-3.5 w-3.5" />
                  Live
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-grow flex-col space-y-3 p-4 sm:p-6 sm:pt-5">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <div className="min-w-0">
            <h5 className="font-heading text-lg tracking-tight text-foreground sm:text-xl">
              {project.companyName}
            </h5>
            <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">
              {project.type} · {duration}
            </p>
          </div>
          <div className="shrink-0 rounded-full border border-border/60 bg-muted/30 p-2">
            {project.type === "Personal" ? (
              <Icons.userFill className="h-3.5 w-3.5" />
            ) : (
              <Icons.work className="h-3.5 w-3.5" />
            )}
          </div>
        </div>
        <p className="line-clamp-3 flex-grow text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>
        <div className="min-w-0">
          <ChipContainer textArr={project.techStack.slice(0, 4)} />
        </div>
        <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap">
          <Button asChild variant="default" className="w-full rounded-full sm:w-auto">
            <Link href={`/projects/${project.id}`}>
              View Project
              <Icons.chevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <div className="flex gap-2 md:hidden">
            {project.githubLink && (
              <Button asChild variant="outline" size="sm" className="flex-1 rounded-full">
                <Link href={project.githubLink} target="_blank" rel="noreferrer">
                  <Icons.gitHub className="mr-1 h-3.5 w-3.5" />
                  Code
                </Link>
              </Button>
            )}
            {project.websiteLink && (
              <Button asChild variant="outline" size="sm" className="flex-1 rounded-full">
                <Link href={project.websiteLink} target="_blank" rel="noreferrer">
                  <Icons.externalLink className="mr-1 h-3.5 w-3.5" />
                  Live
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
