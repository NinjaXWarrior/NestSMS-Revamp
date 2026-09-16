import { AboutPhoto, JourneyMilestone, MissionVisionCard } from "@/types/about-us";

// ============================================================================
// HERO
// ============================================================================

export const ABOUT_HERO = {
  title: "Connecting Brands and Customers Across Nepal",
  description:
    "We bridge the gap between businesses and customers with instant OTPs, high-volume messaging, and reliable SMS across Nepal.",
  primaryCta: { label: "Explore Our Story", href: "#our-story" },
  secondaryCta: { label: "Get in Touch", href: "/contact-us" },
};

/**
 * The hero collage, left to right.
 *
 * Each entry owns its own size, tilt and overlap (`-ml-*`); the tilts
 * alternate right / left down the row. Widths and overlaps are percentages on
 * purpose — they resolve against the collage's own width, so the arrangement
 * keeps its shape at any size and `HeroSection`'s one max-width scales the
 * whole thing.
 *
 * Hover styling (lift, straighten, jump to the front) is shared and lives in
 * `PhotoStack`. The outer two drop below `md` so the remaining three stay
 * large enough to read on a phone.
 *
 * Sources are placeholders pointing at art already in `public/` — swap the
 * `src` values for the real team photos, the layout classes stay as they are.
 */
export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    src: "/images/about-us/about-us-hero-image3.avif",
    alt: "Nest SMS customers across Nepal",
    className: "z-10 aspect-3/4 w-[22%] rotate-4 max-md:hidden",
  },
  {
    src: "/images/about-us/about-us-hero-image4.avif",
    alt: "A bulk SMS campaign going out",
    className:
      "z-20 -ml-[4%] aspect-3/4 w-[24%] -rotate-4 max-md:ml-0 max-md:w-[34%]",
  },
  {
    src: "/images/about-us/about-us-hero-image2.avif",
    alt: "The Nest SMS team",
    className: "z-30 -ml-[5%] aspect-3/4 w-[27%] rotate-4 max-md:w-[38%]",
  },
  {
    src: "/images/about-us/about-us-hero-image1.avif",
    alt: "The Nest SMS delivery dashboard",
    className: "z-20 -ml-[5%] aspect-3/4 w-[24%] -rotate-4 max-md:w-[34%]",
  },
  {
    src: "/images/about-us/about-us-hero-image5.avif",
    alt: "Businesses that trust Nest SMS",
    className: "z-10 -ml-[5%] aspect-3/4 w-[22%] rotate-4 max-md:hidden",
  },
];

// ============================================================================
// MISSION & VISION
// ============================================================================

export const MISSION_VISION_CARDS: MissionVisionCard[] = [
  {
    id: "mission",
    eyebrow: "Our Mission",
    heading: "Connecting Every Business in Nepal Through Smarter Messaging",
    description:
      "Our mission is to make business communication fast, reliable, and effortless. We empower organizations of every size with proven bulk SMS tools that help them reach the customers who matter.",
    image: "/images/about-us/mission.avif",
    imageAlt: "A team planning an SMS campaign together",
    surfaceClassName: "bg-linear-to-b from-[#ADE2FA] to-[#F0F9FF]",
    ctaLabel: "Learn more",
    ctaHref: "/contact-us",
  },
  {
    id: "vision",
    eyebrow: "Our Vision",
    heading: "Every Message Delivered, Every Customer Reached",
    description:
      "We see a Nepal where every business, from the corner shop to the national brand, can talk to its customers instantly and affordably — no technical team required.",
     image: "/images/about-us/vision.avif",
    imageAlt: "Messages reaching customers all over Nepal",
    surfaceClassName: "bg-linear-to-b from-[#ADE2FA] to-[#F0F9FF]",
    ctaLabel: "Learn more",
    ctaHref: "/contact-us",
  },
];

// ============================================================================
// JOURNEY
// ============================================================================

export const JOURNEY_IMAGE = {
  src: "/images/home/dashboard.avif",
  alt: "The Nest SMS platform today",
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "2024-present",
    period: "2024 - Present",
    description:
      "Nest SMS grew from a single delivery route into the platform hundreds of Nepali businesses send from every day — bulk campaigns, OTPs, and system alerts on one panel.",
    ctaLabel: "Learn more",
    ctaHref: "/contact-us",
    img:"/images/about-us/mission.avif"
  },
  {
    id: "2023",
    period: "2023 - 2024",
    description:
      "We expanded our infrastructure to support high-volume messaging, partnering with both NTC and Ncell to ensure 99.9% delivery success across all 77 districts of Nepal.",
    ctaLabel: "Explore features",
    ctaHref: "/features",
    img:"/images/about-us/mission.avif"
  },
  {
    id: "2022",
    period: "2022 - 2023",
    description:
      "Launched our developer-friendly API and comprehensive dashboard, making it easier than ever for businesses to integrate SMS into their workflows and track performance in real-time.",
    ctaLabel: "View API docs",
    ctaHref: "/docs",
    img:"/images/about-us/mission.avif"
  },
];
