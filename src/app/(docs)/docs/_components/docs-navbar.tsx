"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Root } from "fumadocs-core/page-tree";
import { createPortal } from "react-dom";
import { AnimatedMenuIcon } from "@/components/layout/header/AnimatedMenuIcon";
import { NavMenu } from "@/components/layout/header/NavMenu";
import { cn } from "@/lib/utils";
import { DocsSearch } from "./docs-search";
import { DocsSidebar } from "./docs-sidebar";

export function DocsNavbar({ tree }: { tree: Root }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration guard for the portal
    setMounted(true);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuOpen ? "hidden" : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="dark:bg-background sticky top-0 z-50 border-b border-gray-200 bg-white py-2.5 dark:border-gray-800">
        <div className="container mx-auto flex items-center justify-between">
          {/* Left Side - Logo and Navigation */}
          <div className="flex h-full items-center gap-8">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-gray-900 dark:hidden dark:text-white"
            >
              <Image
                src={"/images/shared/logo/nestsms-logo.svg"}
                height={24}
                width={180}
                alt="Nest SMS logo"
                className="hidden md:block"
              />
              <Image
                src={"/images/shared/logo/icon-logo.svg"}
                height={24}
                width={50}
                alt="Nest SMS logo"
                className="md:hidden"
              />
              <span className="ml-1 text-sm font-medium text-[#606D78] dark:text-gray-200">
                v1.0
              </span>
            </Link>
            {/* <Link
            href="/"
            className="hidden items-center gap-2 font-semibold text-gray-900 dark:flex dark:text-white"
          >
            <Image
              src={"/images/shared/logo/icon-logo-white.svg"}
              height={24}
              width={43}
              alt="Nest SMS logo"
            />

            <span className="ml-1 text-sm font-medium text-[#e6e6e6]">v1.0</span>
          </Link> */}
          </div>

          <div className="hidden lg:block">
            <NavMenu />
          </div>

          {/* Right Side - Search, Login, Theme Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="hidden md:block">
              <DocsSearch />
            </div>

            {/* Login Button */}
            <Link
              href="https://myaccount.nestsms.com/login"
              className="bg-primary-gradient hover:bg-primary-gradient-hover rounded-sm px-4 py-[6px] text-nowrap text-white dark:text-white"
            >
              Get Started
            </Link>

            {/* Theme Toggle */}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="rounded-sm p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="docs-mobile-menu"
            >
              <AnimatedMenuIcon isOpen={isMenuOpen} className="size-7" />
            </button>
          </div>
        </div>
      </nav>

      {mounted &&
        createPortal(
          <div
            id="docs-mobile-menu"
            className={cn(
              "fixed inset-x-0 top-13.25 bottom-0 z-49 overflow-y-auto overscroll-contain bg-[#F3F4F6] px-5 py-6 lg:hidden dark:bg-gray-950",
              "transition-all duration-300 ease-in-out",
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-3 opacity-0",
            )}
          >
            <div className="mx-auto dark:bg-gray-900">
              <DocsSidebar tree={tree} onNavigate={() => setIsMenuOpen(false)} />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
