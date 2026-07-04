import { BackgroundEffects } from "@/components/common/background-effects";
import { BackToTop } from "@/components/common/back-to-top";
import { ScrollProgress } from "@/components/common/scroll-progress";
import { SiteFooter } from "@/components/common/site-footer";
import { SiteHeader } from "@/components/common/site-header";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="relative flex min-h-screen min-w-[320px] flex-col overflow-x-hidden">
      <ScrollProgress />
      <BackgroundEffects />
      <SiteHeader />
      <main className="relative z-10 w-full min-w-0 flex-1">{children}</main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
