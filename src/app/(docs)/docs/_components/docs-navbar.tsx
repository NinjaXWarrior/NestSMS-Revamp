"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { NavMenu } from "@/components/layout/header/NavMenu";
import { DocsSearch } from "./docs-search";

export function DocsNavbar() {
  return (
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
            />

            <span className="ml-1 text-sm font-medium text-[#606D78] dark:text-gray-200">v1.0</span>
          </Link>
          <Link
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
          </Link>
        </div>

        <NavMenu />

        {/* Right Side - Search, Login, Theme Toggle */}
        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="hidden md:block">
            <DocsSearch />
          </div>

          {/* Login Button */}
          <Link
            href="/login"
            className="bg-primary rounded-sm px-4 py-[6px] text-white dark:text-white"
          >
            Get Started
          </Link>

          {/* Theme Toggle */}

          {/* Mobile Menu Button */}
          <button
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 md:hidden dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Open menu"
          >
            <Icon name="lucide:menu" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
