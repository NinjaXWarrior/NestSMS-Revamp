"use client";

const sections = [
  {
    title: "Overview",
    href: "#overview",
  },
  {
    title: "Setup",
    href: "#setup",
  },
  {
    title: "Installation",
    href: "#installation",
    nested: true,
  },
  {
    title: "Configuration",
    href: "#configuration",
    nested: true,
  },
  {
    title: "Client",
    href: "#client",
  },
  {
    title: "Initialization",
    href: "#initialization",
    nested: true,
  },
  {
    title: "Project Authentication",
    href: "#unified-project-authentication",
    nested: true,
  },
  {
    title: "Usage",
    href: "#usage",
  },
  {
    title: "Examples",
    href: "#examples",
    nested: true,
  },
  {
    title: "Best Practices",
    href: "#best-practices",
    nested: true,
  },
  {
    title: "Deployment",
    href: "#deployment",
  },
];

export function DocsToc() {
  return (
    <nav className="px-5 py-8">
      <h4 className="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
        On this page
      </h4>
      <ul className="space-y-2.5 text-sm">
        {sections.map(section => (
          <li key={section.href}>
            <a
              href={section.href}
              className={`block border-l-2 transition-colors hover:text-gray-900 dark:hover:text-gray-100 ${
                section.nested
                  ? "border-transparent pl-6 text-gray-600 dark:text-gray-400"
                  : "border-transparent pl-3 text-gray-700 dark:text-gray-300"
              } hover:border-blue-500 dark:hover:border-blue-400`}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
