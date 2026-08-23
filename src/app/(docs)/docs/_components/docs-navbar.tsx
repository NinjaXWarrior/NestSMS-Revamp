"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DocsSearch } from "./docs-search";

export function DocsNavbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const pathname = usePathname();

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  // Check if current path is API reference
  const isApiReference = pathname?.startsWith("/docs/api-reference");
  const isGuides = !isApiReference; // Default to guides for all other /docs routes

  return (
    <nav className="dark:bg-background sticky top-0 z-50 border-b border-gray-200 bg-white dark:border-gray-800">
      <div className="container mx-auto flex h-13 items-center justify-between">
        {/* Left Side - Logo and Navigation */}
        <div className="flex h-full items-center gap-8">
          {/* Logo */}
          <Link
            href="/docs"
            className="flex items-center gap-2 font-semibold text-gray-900 dark:hidden dark:text-white"
          >
            <Image
              src={"/images/shared/logo/icon-logo.svg"}
              height={24}
              width={43}
              alt="Nest SMS logo"
            />

            <span className="ml-1 text-sm font-medium text-[#606D78]">
              v1.0
            </span>
          </Link>
          <Link
            href="/docs"
            className="hidden items-center gap-2 font-semibold text-gray-900 dark:flex dark:text-white"
          >
            <Image
              src={"/images/shared/logo/icon-logo-white.svg"}
              height={24}
              width={43}
              alt="Nest SMS logo"
            />

            <span className="ml-1 text-sm font-medium text-[#606D78]">
              v1.0
            </span>
          </Link>

          {/* Navigation Tabs */}
          <div className="hidden h-full items-center gap-1 md:flex">
            <Link
              href="/docs"
              className={`relative flex h-full items-center border-b-2 px-3 text-sm font-medium transition-colors ${
                isGuides
                  ? "border-[#0842C5] text-[#0842C5] dark:text-blue-400"
                  : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              }`}
            >
              Guides
            </Link>
            <Link
              href="/docs/api-reference"
              className={`relative flex h-full items-center border-b-2 px-3 text-sm font-medium transition-colors ${
                isApiReference
                  ? "border-[#0842C5] text-[#0842C5] dark:text-blue-400"
                  : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              }`}
            >
              API Reference
            </Link>
          </div>
        </div>

        {/* Right Side - Search, Login, Theme Toggle */}
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="hidden md:block">
            <DocsSearch />
          </div>

          {/* Login Button */}
          <Link href="/login" className="">
            Login
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-md p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 md:hidden dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Open menu"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
