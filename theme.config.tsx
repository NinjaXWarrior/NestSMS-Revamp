import Image from "next/image";
import { useRouter } from "next/router";

const Config = {
  logo: (
    <>
      <Image
        src="/images/shared/logo/icon-logo.svg"
        height={24}
        width={43}
        alt="Nest SMS"
        className="dark:hidden"
      />
      <Image
        src="/images/shared/logo/icon-logo-white.svg"
        height={24}
        width={43}
        alt="Nest SMS"
        className="hidden dark:block"
      />
      <span className="ml-2 text-sm font-medium text-[#606D78]">v1.0</span>
    </>
  ),
  project: {
    link: "https://github.com/nestsms",
  },
  docsRepositoryBase: "https://github.com/nestsms/docs",
  footer: {
    text: (
      <div className="flex w-full flex-col items-center sm:items-start">
        <div>
          <a
            className="flex items-center gap-2 font-semibold"
            href="https://nestsms.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nest SMS
          </a>
        </div>
        <p className="mt-6 text-xs">© {new Date().getFullYear()} Nest SMS. All rights reserved.</p>
      </div>
    ),
  },
  editLink: {
    text: "Edit this page on GitHub →",
  },
  feedback: {
    content: "Question? Give us feedback →",
    labels: "feedback",
  },
  sidebar: {
    titleComponent({ title, type }: { title: string; type: "separator" | "item" | "group" }) {
      if (type === "separator") {
        return <div className="my-4 border-t border-gray-200 dark:border-gray-800" />;
      }
      return <>{title}</>;
    },
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
    title: "On This Page",
  },
  navigation: {
    prev: true,
    next: true,
  },
  darkMode: true,
  nextThemes: {
    defaultTheme: "light",
  },
  primaryHue: 216, // Blue color matching #0842C5
  primarySaturation: 94,
  head: function Head() {
    const { asPath, defaultLocale, locale } = useRouter();
    const url = "https://nestsms.com" + (defaultLocale === locale ? asPath : `/${locale}${asPath}`);

    return (
      <>
        <meta property="og:url" content={url} />
        <meta property="og:title" content="Nest SMS Documentation" />
        <meta property="og:description" content="Complete guide to integrate with NestSMS API" />
        <link rel="icon" href="/favicon.ico" />
      </>
    );
  },
  banner: {
    key: "v1-release",
    text: (
      <a href="/docs" target="_blank" rel="noreferrer">
        🎉 Nest SMS API v1.0 is now available. Read more →
      </a>
    ),
    dismissible: true,
  },
  gitTimestamp: ({ timestamp }: { timestamp: Date }) => (
    <>Last updated on {timestamp.toLocaleDateString()}</>
  ),
  search: {
    placeholder: "Search documentation...",
  },
  navbar: {
    extraContent: (
      <a
        href="/login"
        className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
      >
        Login
      </a>
    ),
  },
  useNextSeoProps() {
    const { asPath } = useRouter();
    if (asPath !== "/") {
      return {
        titleTemplate: "%s – Nest SMS",
      };
    }
    return {
      titleTemplate: "Nest SMS Documentation",
    };
  },
};

export default Config;
