import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

import { AboutSection } from "@/components/about/about-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import {
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/section-reveal";
import ContributionCard from "@/components/contributions/contribution-card";
import ExperienceCard from "@/components/experience/experience-card";
import { HeroSection } from "@/components/hero/hero-section";
import ProjectCard from "@/components/projects/project-card";
import { ServicesSection } from "@/components/services/services-section";
import SkillsCard from "@/components/skills/skills-card";
import { Button } from "@/components/ui/button";
import { featuredContributions } from "@/config/contributions";
import { experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { featuredProjects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${pagesConfig.home.metadata.title}`,
  description:
    "Satish Madhunala - Full-Stack Developer specializing in modern and responsive web applications with the MERN stack. Explore my projects and skills.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-2 text-center sm:space-y-4">
      <AnimatedText
        as="h2"
        className="font-heading text-2xl leading-tight sm:text-4xl md:text-5xl"
      >
        {title}
      </AnimatedText>
      <AnimatedText
        as="p"
        delay={0.1}
        className="max-w-[40rem] text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg"
      >
        {description}
      </AnimatedText>
    </div>
  );
}

export default function IndexPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authorName,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    email: siteConfig.email,
    jobTitle: "Full-Stack Developer",
    sameAs: [siteConfig.links.github],
  };

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <HeroSection />
      <AboutSection />

      <SectionReveal
        className="container my-10 space-y-6 rounded-2xl bg-muted/50 py-8 sm:my-14 sm:space-y-8 sm:rounded-3xl sm:py-12 md:my-20"
        id="projects"
      >
        <SectionHeading
          title={pagesConfig.projects.title}
          description={pagesConfig.projects.description}
        />
        <StaggerGrid className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featuredProjects.map((exp, index) => (
            <StaggerItem key={exp.id} className="h-full w-full min-w-0">
              <ProjectCard project={exp} featured={index === 0} />
            </StaggerItem>
          ))}
        </StaggerGrid>
        <AnimatedText delay={0.15} className="flex justify-center">
          <Link href="/projects">
            <Button
              variant="outline"
              className="rounded-full transition-transform hover:scale-[1.03]"
            >
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </SectionReveal>

      {experiences.length > 0 && (
        <SectionReveal
          className="container my-10 space-y-6 py-8 sm:my-14 sm:space-y-8 sm:py-12 md:my-20"
          id="experience"
        >
          <SectionHeading
            title={pagesConfig.experience.title}
            description={pagesConfig.experience.description}
          />
          <StaggerGrid className="mx-auto grid grid-cols-1 justify-center gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.slice(0, 3).map((experience) => (
              <StaggerItem key={experience.id} className="min-w-0">
                <ExperienceCard experience={experience} />
              </StaggerItem>
            ))}
          </StaggerGrid>
          <AnimatedText delay={0.15} className="flex justify-center">
            <Link href="/experience">
              <Button
                variant="outline"
                className="rounded-full transition-transform hover:scale-[1.03]"
              >
                <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
              </Button>
            </Link>
          </AnimatedText>
        </SectionReveal>
      )}

      <SectionReveal
        className="container my-10 space-y-6 rounded-2xl bg-muted/50 py-8 sm:my-14 sm:space-y-8 sm:rounded-3xl sm:py-12 md:my-20"
        id="contributions"
      >
        <SectionHeading
          title={pagesConfig.contributions.title}
          description={pagesConfig.contributions.description}
        />
        <ContributionCard contributions={featuredContributions} />
        <AnimatedText delay={0.15} className="flex justify-center">
          <Link href="/contributions">
            <Button
              variant="outline"
              className="rounded-full transition-transform hover:scale-[1.03]"
            >
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </SectionReveal>

      <SectionReveal
        className="container my-10 space-y-6 py-8 sm:my-14 sm:space-y-8 sm:py-12 md:my-20"
        id="skills"
      >
        <SectionHeading
          title={pagesConfig.skills.title}
          description={pagesConfig.skills.description}
        />
        <SkillsCard featured />
        <AnimatedText delay={0.15} className="flex justify-center">
          <Link href="/skills">
            <Button
              variant="outline"
              className="rounded-full transition-transform hover:scale-[1.03]"
            >
              <Icons.chevronDown className="mr-2 h-4 w-4" /> View All
            </Button>
          </Link>
        </AnimatedText>
      </SectionReveal>

      <ServicesSection />
    </ClientPageWrapper>
  );
}
