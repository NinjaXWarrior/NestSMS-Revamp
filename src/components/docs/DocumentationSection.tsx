import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import Text from "@/components/common/layout/Text";
import { cn } from "@/lib/utils";

// --- Local Data Constants ---

const GETTING_STARTED_CARDS = [
  {
    id: "quick-start",
    title: "Quick Start",
    description:
      "Dive into detailed API documentation designed to streamline your development process and get your first SMS sent in minutes.",
    href: "/docs",
    img: "/images/docs/quick-start.png",
  },
  {
    id: "api-reference",
    title: "API Reference",
    description:
      "Step into a library of guides dedicated to developers looking to integrate deeply with the Nest SMS platform.",
    href: "/docs/api-keys",
    img: "/images/docs/api-reference.png",
  },
  {
    id: "xyz-endpoint",
    title: "Core Endpoints",
    description:
      "Explore detailed endpoint specifications, authentication methods, and response schemas for reliable integrations.",
    href: "/docs/frameworks/nextjs",
    img: "/images/docs/core.png",
  },
];

const FRAMEWORKS = [
  { name: "ReactJS", icon: "simple-icons:react", color: "text-[#61DAFB]" },
  { name: "Next.js", icon: "simple-icons:nextdotjs", color: "text-black dark:text-white" },
  { name: "Angular.js", icon: "simple-icons:angular", color: "text-[#DD0031]" },
  { name: "Astro.js", icon: "simple-icons:astro", color: "text-[#FF5D01]" },
  { name: "Vue", icon: "simple-icons:vuedotjs", color: "text-[#4FC08D]" },
  { name: "Nuxt.js", icon: "simple-icons:nuxtdotjs", color: "text-[#00DC82]" },
  { name: "iOS Swift", icon: "simple-icons:swift", color: "text-[#F05138]" },
  { name: "Android Kotlin", icon: "simple-icons:kotlin", color: "text-[#7F52FF]" },
  { name: "Expo", icon: "simple-icons:expo", color: "text-black dark:text-white" },
  { name: "Flutter", icon: "simple-icons:flutter", color: "text-[#02569B]" },
  { name: "Python", icon: "simple-icons:python", color: "text-[#3776AB]" },
  { name: "Node.js", icon: "simple-icons:nodedotjs", color: "text-[#339933]" },
];

const SELF_HOST_FEATURES = [
  { id: "auth", label: "Auth" },
  { id: "realtime", label: "Realtime" },
  { id: "storage", label: "Storage" },
  { id: "analytics", label: "Analytics" },
];

// --- Main Component ---

export default function DocumentationSection() {
  return (
    <div className="">
      {/* Header Area */}
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-2xl flex-col gap-0">
          <Text
            as="h1"
            variant="heading1"
            weight="semibold"
            className="mb-1! tracking-tight text-slate-900 md:text-[32px]!"
          >
            Nest SMS Documentation
          </Text>
          <Text variant="paragraphLarge" className="text-lg! leading-relaxed text-slate-600">
            Not sure where to begin? Browse our guides & API reference to get started. Plus, use our
            Postman collection for easy API calls.
          </Text>
        </div>
        <div className="hidden lg:block">
          <Image
            src={"/images/shared/logo/icon-logo.svg"}
            width={60}
            height={36}
            alt="Nest sms logo"
            className="dark:hidden"
          />
          <Image
            src={"/images/shared/logo/icon-logo-white.svg"}
            width={60}
            height={36}
            alt="Nest sms logo"
            className="hidden dark:block"
          />
        </div>
      </div>

      <hr className="my-4! mb-8! border-slate-100" />

      {/* Getting Started Section */}
      <div className="mb-6 sm:mb-10 lg:mb-16">
        <Text
          as="h2"
          variant="heading3"
          weight="semibold"
          className="mt-6 mb-2 border-none text-slate-900 md:text-2xl! lg:mb-4!"
        >
          Getting started
        </Text>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {GETTING_STARTED_CARDS.map((card) => (
            <div key={card.id} className="flex flex-col">
              {/* Blue Placeholder Graphic */}
              <div className="relative mb-1 aspect-4/2.5 w-full rounded-[4px] bg-[#129eea] dark:bg-slate-900">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object- rounded-[4px] object-left"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <Text
                as="h3"
                variant="heading4"
                weight="semibold"
                className="my-2! text-slate-900 lg:text-xl"
              >
                {card.title}
              </Text>
              <Text variant="paragraphSmall" className="flex-1 text-[#525B5A] sm:mb-1.5!">
                {card.description}
              </Text>

              <Link
                href={card.href}
                className="group hover:text-primary my-0! flex w-fit items-center gap-2 rounded transition-colors"
              >
                <Text
                  as="p"
                  variant="labelMedium"
                  weight="semibold"
                  className="group-hover:text-primary! my-0!"
                >
                  Get Started
                </Text>
                <Icon
                  name="lucide:arrow-right"
                  className="group-hover:text-primary! h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Connect a Framework Section */}
      <div className="mb-1 grid grid-cols-1 items-start gap-6 sm:mb-4 sm:gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4 lg:pr-8">
          <Text
            as="h2"
            variant="heading3"
            weight="semibold"
            className="my-0! border-none text-slate-900"
          >
            Connect a framework
          </Text>
          <Text variant="paragraphMedium" className="text-slate-600">
            Start with a framework quickstart and connect your project in minutes.
          </Text>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:col-span-8">
          {FRAMEWORKS.map((framework) => (
            <Link
              key={framework.name}
              href={`/docs/frameworks/${framework.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              className="focus:ring-primary flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-slate-300 hover:shadow-sm focus:ring-2 focus:outline-none sm:p-4 dark:border-slate-600 dark:bg-zinc-900"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                <Icon name={framework.icon} className={cn("h-6 w-6", framework.color)} />
              </div>
              <Text variant="labelMedium" weight="medium" className="my-0! text-slate-800">
                {framework.name}
              </Text>
            </Link>
          ))}
        </div>
      </div>

      <hr className="mb-1 border-slate-100 sm:mb-4!" />

      {/* Self-Host Section */}
      <div className="my-6 grid grid-cols-1 gap-4 sm:my-10! sm:gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-4 lg:pr-8">
          <Text as="h2" variant="heading3" weight="semibold" className="my-0! text-slate-900">
            Self-host Nest SMS
          </Text>
          <Text variant="paragraphMedium" className="mt-0! text-slate-600">
            Get started with self-hosting Supabase.
          </Text>
          <Link
            href="/docs/self-hosting"
            className="text-primary focus:ring-primary hover:text-primary w-fit rounded transition-colors focus:ring-2 focus:outline-none"
          >
            <Text variant="labelMedium" weight="medium" className="inherit text-primary!">
              More on Self-Hosting
            </Text>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:col-span-6">
          {SELF_HOST_FEATURES.map((feature) => (
            <div key={feature.id} className="flex items-center gap-4">
              <div className="size-7 shrink-0 rounded-sm border border-slate-200 bg-slate-50/50 dark:border-slate-700 dark:bg-gray-800" />
              <Text variant="labelMedium" weight="medium" className="my-0! text-slate-800">
                {feature.label}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
