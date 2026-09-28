"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Node, Root } from "fumadocs-core/page-tree";
import Icon from "@/components/common/icon";

/**
 * The left-hand navigation.
 *
 * Every entry comes from `docsSource.pageTree`, which fumadocs builds from the
 * `meta.json` files in `content/docs` — so adding a page to that folder and
 * listing it in `meta.json` is all it takes to appear here. Nothing about the
 * navigation is duplicated in this file.
 */
export function DocsSidebar({ tree, onNavigate }: { tree: Root; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="space-y-6 pb-6">
      <TreeNodes nodes={tree.children} pathname={pathname} onNavigate={onNavigate} />

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 pt-6 dark:border-gray-800">
        <nav className="space-y-2.5">
          <SidebarBottomItem
            icon={<Icon name="lucide:file-text" />}
            href="/docs"
            label="Docs"
            onNavigate={onNavigate}
          />
          <SidebarBottomItem
            icon={<Icon name="lucide:code" />}
            href="/docs/developers"
            label="Developers"
            onNavigate={onNavigate}
          />
          <SidebarBottomItem
            icon={<Icon name="lucide:video" />}
            href="/docs/learn"
            label="Learn"
            onNavigate={onNavigate}
          />
        </nav>
      </div>
    </div>
  );
}

/**
 * Renders the tree as titled groups, in the order `meta.json` declares.
 *
 * A folder becomes a heading with its pages beneath. A separator starts a new
 * group that collects the loose pages that follow it. Loose pages before any
 * folder or separator fall under "Getting Started", which is what the old
 * hand-written navigation called them.
 */
function TreeNodes({
  nodes,
  pathname,
  onNavigate,
}: {
  nodes: Node[];
  pathname: string | null;
  onNavigate?: () => void;
}) {
  const groups: { title: React.ReactNode; items: Node[] }[] = [
    { title: "Getting Started", items: [] },
  ];

  for (const node of nodes) {
    if (node.type === "folder") {
      groups.push({ title: node.name, items: node.children });
      groups.push({ title: null, items: [] });
    } else if (node.type === "separator") {
      groups.push({ title: node.name ?? null, items: [] });
    } else {
      groups.at(-1)!.items.push(node);
    }
  }

  return groups
    .filter((group) => group.items.length > 0)
    .map((group, index) => (
      <div key={index}>
        {group.title && (
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-[#1F2937] dark:text-gray-200">
            {group.title}
          </h3>
        )}
        <ul className="space-y-2.5">
          {group.items.map((item) =>
            item.type === "page" ? (
              <li key={item.url}>
                <Link
                  href={item.url}
                  onClick={onNavigate}
                  className={`block text-sm font-medium transition-colors ${
                    pathname === item.url
                      ? "text-primary"
                      : "hover:text-primary text-[#4B5563]/80 dark:text-gray-400 dark:hover:text-gray-100"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ) : null,
          )}
        </ul>
      </div>
    ));
}

function SidebarBottomItem({
  href,
  label,
  icon,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex items-center gap-3 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
