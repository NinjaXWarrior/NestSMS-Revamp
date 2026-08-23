"use client";

import { useEffect, useRef, useState } from "react";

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
    title: "Unified Project Authentication",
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

export function ActiveToc() {
  const [activeId, setActiveId] = useState<string>("");
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0 });
  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});

  useEffect(() => {
    // Get all heading elements
    const headingElements = sections
      .map(section => {
        const id = section.href.replace("#", "");
        return document.getElementById(id);
      })
      .filter((el): el is HTMLElement => el !== null);

    // Intersection Observer to detect which heading is in view
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0px -80% 0px",
        threshold: 1.0,
      }
    );

    headingElements.forEach(element => {
      observer.observe(element);
    });

    return () => {
      headingElements.forEach(element => {
        observer.unobserve(element);
      });
    };
  }, []);

  // Update indicator position when active item changes
  useEffect(() => {
    if (activeId && itemRefs.current[activeId]) {
      const activeElement = itemRefs.current[activeId];
      const navElement = activeElement?.closest("nav");

      if (activeElement && navElement) {
        const navRect = navElement.getBoundingClientRect();
        const itemRect = activeElement.getBoundingClientRect();

        // Calculate position relative to the nav container
        const top = itemRect.top - navRect.top;
        const height = itemRect.height;

        setIndicatorStyle({
          top,
          height,
        });
      }
    }
  }, [activeId]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);

    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <nav className="relative px-5 pb-8">
      <h4 className="mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
        On this page
      </h4>

      {/* Background border track */}
      <div className="absolute top-10 bottom-8 left-5 w-0.5 rounded-full bg-gray-200 dark:bg-gray-800" />

      {/* Animated indicator - aligned with the border */}
      <div
        className="absolute left-[1.2188rem] w-0.5 bg-blue-500 transition-all duration-300 ease-out dark:bg-blue-400"
        style={{
          top: `${indicatorStyle.top}px`,
          height: `${indicatorStyle.height}px`,
          opacity: activeId ? 1 : 0,
          transform: "translateX(-50%)",
        }}
      />

      <ul className="relative space-y-2.5 text-sm">
        {sections.map(section => {
          const id = section.href.replace("#", "");
          const isActive = activeId === id;

          return (
            <li
              key={section.href}
              ref={el => {
                itemRefs.current[id] = el;
              }}
            >
              <a
                href={section.href}
                onClick={e => handleClick(e, section.href)}
                className={`block transition-all duration-200 ${
                  section.nested
                    ? isActive
                      ? "pl-6 font-medium text-blue-600 dark:text-blue-400"
                      : "pl-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                    : isActive
                      ? "pl-3 font-medium text-blue-600 dark:text-blue-400"
                      : "pl-3 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
                }`}
              >
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
