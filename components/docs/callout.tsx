import type { ReactNode } from "react";
import { Callout as NextraCallout } from "nextra/components";

interface CalloutProps {
  title?: string;
  children: ReactNode;
  type?: "info" | "warning" | "error" | "default";
}

/**
 * Custom Callout component that wraps Nextra's Callout
 * Maps our types to Nextra's types and adds custom styling
 */
export function Callout({ title, children, type = "info" }: CalloutProps) {
  // Map our types to Nextra's types
  const nextraType =
    type === "error"
      ? "error"
      : type === "warning"
        ? "warning"
        : type === "info"
          ? "info"
          : "default";

  return (
    <NextraCallout type={nextraType}>
      {title && <strong className="mb-1.5 block font-semibold">{title}</strong>}
      {children}
    </NextraCallout>
  );
}
