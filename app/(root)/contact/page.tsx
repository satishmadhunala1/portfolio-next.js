import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import { ContactInfoCard } from "@/components/contact/contact-info-card";
import GithubRedirectCard from "@/components/contact/github-redirect-card";
import { ContactForm } from "@/components/forms/contact-form";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: pagesConfig.contact.metadata.title,
  description: pagesConfig.contact.metadata.description,
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <PageContainer
      title={pagesConfig.contact.title}
      description={pagesConfig.contact.description}
    >
      <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <ContactForm />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-stretch gap-5 sm:gap-6">
          <ContactInfoCard />
          <GithubRedirectCard />
        </div>
      </div>
    </PageContainer>
  );
}
