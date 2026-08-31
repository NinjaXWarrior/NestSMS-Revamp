import Link from "next/link";
import type { BreadcrumbItem } from "fumadocs-core/breadcrumb";

/**
 * The trail above the article. Items come from fumadocs' `getBreadcrumbItems`,
 * which walks the same page tree the sidebar renders, so the trail always
 * matches where the page sits in `meta.json`.
 */
export function DocsBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav className="mb-6 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          {item.url ? (
            <Link
              href={item.href}
              className="hover:text-primary transition-colors dark:hover:text-blue-400"
            >
              {item.name}
            </Link>
          ) : (
            <span className="text-gray-900 dark:text-gray-100">{item.label}</span>
          )}
          {index < items.length - 1 && <span className="text-gray-400 dark:text-gray-600">/</span>}
          {index < items.length - 1 && <span className="text-gray-400 dark:text-gray-600">/</span>}
        </span>
      ))}
    </nav>
  );
}
