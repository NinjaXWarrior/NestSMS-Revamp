"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { useTheme } from "next-themes";

/**
 * Wraps the docs layout with a div that carries `.docs-dark` when the active
 * theme is dark. The root ThemeProvider writes `data-docs-theme` on `<html>`
 * (not the `.dark` class), so dark-mode CSS / Tailwind `dark:` variants are
 * scoped exclusively to this wrapper – other routes are unaffected.
 */
export function DocsThemeWrapper({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className={isDark ? "docs-dark bg-background" : ""} data-docs-theme-wrapper="">
      {children}
    </div>
  );
}
