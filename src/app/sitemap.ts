import { MetadataRoute } from "next";
import { docsSource, getAllFaqSlugs, getAllLegalSlugs } from "@/lib/source";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://nestsms.com.np";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/contact",
    "/faq",
    "/features/advanced-security",
    "/features/ai-sms-generation",
    "/features/built-in-payment-system",
    "/features/bulk-sms",
    "/features/content-filtering",
    "/features/custom-sender-id",
    "/features/dynamic-templates",
    "/features/language-translation",
    "/features/live-analytics",
    "/features/reseller-api",
    "/features/reseller-dashboard",
    "/features/sms-campaign",
    "/features/url-shortener",
    "/tools/language-translator",
    "/tools/sms-length",
    "/tools/unicode-length",
    "/tools/url-shortener",
    "/tools/vcf-to-csv",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const legalRoutes: MetadataRoute.Sitemap = getAllLegalSlugs().map(({ slug }) => ({
    url: `${BASE_URL}/legal/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const faqRoutes: MetadataRoute.Sitemap = getAllFaqSlugs().map(({ slug }) => ({
    url: `${BASE_URL}/faq/${slug.join("/")}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const docsRoutes: MetadataRoute.Sitemap = docsSource.getPages().map((page) => ({
    url: `${BASE_URL}${page.url}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...legalRoutes, ...faqRoutes, ...docsRoutes];
}
