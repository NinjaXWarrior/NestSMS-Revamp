import React from "react";
import { DocsLayout } from "../_components";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocsLayout>{children}</DocsLayout>;
}
