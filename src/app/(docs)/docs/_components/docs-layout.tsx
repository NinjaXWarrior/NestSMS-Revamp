import type { ReactNode } from "react";
import { docsSource } from "@/lib/source";
import { DocsNavbar } from "./docs-navbar";
import { DocsSidebar } from "./docs-sidebar";
import { ScrollableSidebar } from "./scrollable-sidebar";

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <DocsNavbar tree={docsSource.pageTree} />
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="dark:bg-background hidden border-r border-gray-200 bg-white lg:block dark:border-gray-800">
          <ScrollableSidebar>
            <DocsSidebar tree={docsSource.pageTree} />
          </ScrollableSidebar>
        </aside>

        <main className="dark:bg-background min-w-0 bg-white">{children}</main>
      </div>
    </>
  );
}
