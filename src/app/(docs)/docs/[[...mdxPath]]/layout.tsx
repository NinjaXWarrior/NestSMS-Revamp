import React from "react";
import { DocsLayout } from "../_components";
import { DocsThemeWrapper } from "../_components/docs-theme-wrapper";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsThemeWrapper>
      <DocsLayout>{children}</DocsLayout>
    </DocsThemeWrapper>
  );
}
