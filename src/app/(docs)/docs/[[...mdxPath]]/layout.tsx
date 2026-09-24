import React from "react";
import Footer from "@/components/layout/footer/Footer";
import { DocsLayout } from "../_components";
import { DocsThemeWrapper } from "../_components/docs-theme-wrapper";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsThemeWrapper>
      <DocsLayout>{children}</DocsLayout>
      <Footer invertColors />
    </DocsThemeWrapper>
  );
}
