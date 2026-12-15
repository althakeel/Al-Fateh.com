
import type { MetadataRoute } from "next";

import { getLocalizedPathname, locales } from "@/lib/i18n";
import { blogPosts, hasArabicBlogPost } from "@/data/blog";

import {
  type ServiceOffering,
  type ServiceSection,
  servicePath,
  visibleServices,
} from "@/data/services";

import { serviceFaqs } from "@/data/serviceFaqs";
import { siteConfig } from "@/data/site";
import { hasArabicCopy } from "@/lib/translations";

// ========================================
// TYPES
// ========================================

type LocalizedRoute = MetadataRoute.Sitemap[number] & {
  hasArabic: boolean;
};

// ========================================
// ARABIC TRANSLATION VALIDATION
// ========================================

function hasArabicServiceSection(
  section: ServiceSection
): boolean {
  const {
    label,
    aside,
    detail,
    note,
    points = [],
    groups = [],
  } = section;

  return (
    [label, aside, detail, note, ...points].every(
      (text) => !text || hasArabicCopy(text)
    ) &&
    groups.every(hasArabicServiceSection)
  );
}

function hasArabicService(
  service: ServiceOffering
): boolean {
  const {
    title,
    description,
    plain,
    note,
    industryIntro = [],
    industryNote,
    offerings,
    industries = [],
  } = service;

  return (
    [
      title,
      description,
      plain,
      note,
      industryNote,
      ...industryIntro,
    ].every((text) => !text || hasArabicCopy(text)) &&

    [...offerings, ...industries].every(
      hasArabicServiceSection
    ) &&

    (serviceFaqs[title] ?? []).every(
      ({ question, answer }) =>
        hasArabicCopy(question) &&
        hasArabicCopy(answer)
    )
  );
}

// ========================================
// ROUTE GENERATOR
// ========================================

function createRoute(
  path: string,
  priority: number,
  hasArabic = true
): LocalizedRoute {
  return {
    url: new URL(path || "/", siteConfig.url).href,
    hasArabic,
    changeFrequency: "daily",
    priority,
  };
}

// ========================================
// SITEMAP GENERATION
// ========================================

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: LocalizedRoute[] = [];

  // ======================================
  // 1. HOMEPAGE
  // ======================================

  routes.push(createRoute("/", 1.0));

  // ======================================
  // 2. OUR SERVICES
  // ======================================

  routes.push(createRoute("/services", 0.9));

  // Individual service pages
  // Automatically follows visibleServices.

  for (const service of visibleServices) {
    routes.push(
      createRoute(
        servicePath(service.title),
        0.8,
        hasArabicService(service)
      )
    );
  }

  // ======================================
  // 3. ABOUT US
  // ======================================

  routes.push(createRoute("/about", 0.8));

  // ======================================
  // 4. EXPERTISE
  // ======================================

  routes.push(createRoute("/expertise", 0.8));

  // ======================================
  // 5. WHY US
  // ======================================

  routes.push(createRoute("/why-us", 0.8));

  // ======================================
  // 6. BLOGS
  // ======================================

  routes.push(createRoute("/blog", 0.8));

  // Individual blog articles
  // Automatically follows blogPosts.

  for (const post of blogPosts) {
    if (!post.slug) continue;

    routes.push(
      createRoute(
        `/blog/${encodeURIComponent(post.slug)}`,
        0.7,
        hasArabicBlogPost(post)
      )
    );
  }

  // ======================================
  // 7. CONTACT US
  // ======================================

  routes.push(createRoute("/contact", 0.9));

  // ======================================
  // 8. LOCALIZATION AND HREFLANG
  // ======================================

  const localizedEntries: MetadataRoute.Sitemap =
    routes.flatMap(({ hasArabic, ...route }) => {
      const path = new URL(route.url).pathname;

      const en = new URL(
        getLocalizedPathname(path, "en"),
        siteConfig.url
      ).href;

      const ar = new URL(
        getLocalizedPathname(path, "ar"),
        siteConfig.url
      ).href;

      const languages = hasArabic
        ? {
            en,
            ar,
            "x-default": en,
          }
        : {
            en,
            "x-default": en,
          };

      return [...locales]
        .filter(
          (locale) =>
            locale === "en" ||
            (locale === "ar" && hasArabic)
        )
        .sort(
          (a, b) =>
            Number(a !== "en") -
            Number(b !== "en")
        )
        .map((locale) => ({
          ...route,
          url: locale === "ar" ? ar : en,
          alternates: {
            languages,
          },
        }));
    });

  // ======================================
  // 9. REMOVE DUPLICATE URLS
  // ======================================

  return Array.from(
    new Map(
      localizedEntries.map((entry) => [
        entry.url,
        entry,
      ])
    ).values()
  );
}
