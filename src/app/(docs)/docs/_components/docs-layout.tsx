import type { ReactNode } from "react";
import { AdaptiveLayout } from "./adaptive-layout";
import { DocsNavbar } from "./docs-navbar";
import { DocsSidebar } from "./docs-sidebar";
import { PagefindLoader } from "./pagefind-loader";

interface DocsLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export function DocsLayout({ children, sidebar }: DocsLayoutProps) {
  return (
    <>
      <PagefindLoader />
      <DocsNavbar />
      <AdaptiveLayout sidebar={sidebar ?? <DocsSidebar />}>
        {children}
      </AdaptiveLayout>
    </>
  );
}
