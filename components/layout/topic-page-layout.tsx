import type { ReactNode } from "react";
import { ArticleLayout } from "@/components/layout/article-layout";
import { AsideLinks } from "@/components/layout/aside-links";
import type { AsideLink } from "@/components/layout/aside-links";
import { TopicBreadcrumb } from "@/components/layout/topic-breadcrumb";
import { TopicNav } from "@/components/layout/topic-nav";
import { SupportAside } from "@/components/support/support-aside";

export function TopicPageLayout({
  children,
  aside,
  nav = <TopicNav />,
}: {
  children: ReactNode;
  aside: AsideLink[];
  /** What closes the page. Defaults to the previous / next topic cards. */
  nav?: ReactNode;
}) {
  return (
    <ArticleLayout
      evenWidth
      aside={<AsideLinks links={aside} footer={<SupportAside />} />}
    >
      <TopicBreadcrumb />
      {children}
      {nav}
    </ArticleLayout>
  );
}
