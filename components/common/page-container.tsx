import React from "react";

import { ClientPageWrapper } from "./client-page-wrapper";
import PageHeader from "./page-header";

interface PageContainerProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageContainer({
  title,
  description,
  children,
}: PageContainerProps) {
  return (
    <ClientPageWrapper>
      <div className="container w-full min-w-0 py-4 sm:py-6">
        <PageHeader title={title} description={description} />
        <div className="w-full min-w-0 overflow-x-hidden">{children}</div>
      </div>
    </ClientPageWrapper>
  );
}
