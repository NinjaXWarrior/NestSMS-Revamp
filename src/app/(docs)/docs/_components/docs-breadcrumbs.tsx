import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface DocsBreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function DocsBreadcrumbs({ items }: DocsBreadcrumbsProps) {
  return (
    <nav className="mb-6 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-900 dark:text-gray-100">
              {item.label}
            </span>
          )}
          {index < items.length - 1 && (
            <span className="text-gray-400 dark:text-gray-600">/</span>
          )}
        </span>
      ))}
    </nav>
  );
}
