import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { cn, formatDateFromObj } from "@/lib/utils";
import profileImg from "@/public/profile-img.png";

interface ProjectPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function Project({ params }: ProjectPageProps) {
  const { projectId } = await params;
  let project = Projects.find((val) => val.id === projectId);
  if (!project) {
    redirect("/projects");
  }

  return (
    <article className="container relative max-w-3xl overflow-x-hidden py-4 sm:py-6 lg:py-10">
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "mb-4 inline-flex xl:absolute xl:left-[-200px] xl:top-14 xl:mb-0"
        )}
      >
        <Icons.chevronLeft className="mr-2 h-4 w-4" />
        All Projects
      </Link>
      <div className="min-w-0">

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="min-w-0 font-heading text-2xl leading-tight sm:text-4xl lg:text-5xl">
            {project.companyName}
          </h1>
          <div className="flex shrink-0 items-center gap-3">
            {project.githubLink && (
              <CustomTooltip text="Link to the source code.">
                <Link href={project.githubLink} target="_blank">
                  <Icons.gitHub className="h-5 w-5 text-muted-foreground hover:text-foreground sm:h-6 sm:w-6" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text="Please note that some project links may be temporarily unavailable.">
                <Link href={project.websiteLink} target="_blank">
                  <Icons.externalLink className="h-5 w-5 text-muted-foreground hover:text-foreground sm:h-6 sm:w-6" />
                </Link>
              </CustomTooltip>
            )}
          </div>
        </div>
        <ChipContainer textArr={project.category} />
        <div className="mt-4 flex space-x-4">
          <Link
            href={siteConfig.links.github}
            className="flex min-w-0 items-center space-x-2 text-sm"
          >
            <Image
              src={profileImg}
              alt={siteConfig.authorName}
              width={42}
              height={42}
              className="h-9 w-9 shrink-0 rounded-full bg-background sm:h-[42px] sm:w-[42px]"
            />

            <div className="min-w-0 flex-1 text-left leading-tight">
              <p className="truncate font-medium">{siteConfig.authorName}</p>
              <p className="text-[12px] text-muted-foreground">
                @{siteConfig.username}
              </p>
            </div>
          </Link>
        </div>
      </div>

      <Image
        src={project.companyLogoImg}
        alt={project.companyName}
        width={720}
        height={405}
        className="my-6 h-auto w-full rounded-md border bg-muted transition-colors sm:my-8"
        priority
      />

      <div className="mb-7 min-w-0">
        <h2 className="mb-2 inline-block font-heading text-xl leading-tight sm:text-3xl">
          Tech Stack
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7 min-w-0">
        <h2 className="mb-2 inline-block font-heading text-xl leading-tight sm:text-3xl">
          Description
        </h2>
        <ProjectDescription
          paragraphs={project.descriptionDetails.paragraphs}
          bullets={project.descriptionDetails.bullets}
        />
      </div>

      <div className="mb-7 min-w-0">
        <h2 className="mb-4 inline-block font-heading text-xl leading-tight sm:mb-5 sm:text-3xl">
          Page Info
        </h2>
        {project.pagesInfoArr.map((page, ind) => (
          <div key={ind} className="min-w-0">
            <h3 className="mt-3 flex items-start font-heading text-base leading-tight sm:items-center sm:text-xl">
              <Icons.star className="mr-2 mt-0.5 h-4 w-4 shrink-0 sm:mt-0 sm:h-5 sm:w-5" />
              <span className="min-w-0">{page.title}</span>
            </h3>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground sm:text-base">
                {page.description}
              </p>
              {page.imgArr.map((img, ind) => (
                <Image
                  src={img}
                  key={ind}
                  alt={img}
                  width={720}
                  height={405}
                  className="my-4 h-auto w-full rounded-md border bg-muted transition-colors"
                  priority
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <hr className="mt-12" />
      <div className="flex justify-center py-6 lg:py-10">
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <Icons.chevronLeft className="mr-2 h-4 w-4" />
          All Projects
        </Link>
      </div>
    </article>
  );
}
