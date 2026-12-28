import { staticSitemapRoutes } from "@/data/sitemap-routes.generated";

import type { MetadataRoute } from "next";

import { getLocalizedPathname, locales } from "@/lib/i18n";
import { listPublishedBlogs } from "@/lib/blogs-server";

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
    changeFrequency: "weekly",
    priority,
  };
}

// ========================================
// SITEMAP GENERATION
// ========================================

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: LocalizedRoute[] = [];

  for (const path of staticSitemapRoutes) {
    const priority =
      path === "/" ? 1.0 :
      path === "/services" || path === "/contact" ? 0.9 :
      0.8;

    routes.push(createRoute(path, priority));
  }

  // ======================================
  // 1. HOMEPAGE
  // ======================================



  // ======================================
  // 2. OUR SERVICES
  // ======================================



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



  // ======================================
  // 4. EXPERTISE
  // ======================================



  // ======================================
  // 5. WHY US
  // ======================================



  // ======================================
  // 6. BLOGS
  // ======================================



  // Individual blog articles
  // Automatically follows blogPosts.

  const publishedBlogs = await listPublishedBlogs();

  for (const post of publishedBlogs) {
    if (!post.slug || !post.title?.trim()) continue;

    const route = createRoute(
      `/blog/${encodeURIComponent(post.slug)}`,
      0.7,
      Boolean(post.titleAr?.trim())
    );

    const timestamp = post.updatedAt || post.publishedAt || post.createdAt;

    if (Number.isFinite(timestamp) && timestamp > 0) {
      route.lastModified = new Date(timestamp);
    }

    routes.push(route);
  }

  // ======================================
  // 7. CONTACT US
  // ======================================



// ========================================
// 8. LOCALIZED SITEMAP ENTRIES
// ========================================

const localizedEntries: MetadataRoute.Sitemap =
  routes.flatMap(({ hasArabic, ...route }) => {
    const path = new URL(route.url).pathname;

    const languages = Object.fromEntries(
      [...locales]
        .filter((locale) => locale === "en" || hasArabic)
        .map((locale) => [
          locale,
          new URL(
            getLocalizedPathname(path, locale),
            siteConfig.url
          ).href,
        ])
    );

    return [...locales]
      .filter((locale) => locale === "en" || hasArabic)
      .map((locale) => ({
        ...route,
        url: languages[locale],
        alternates: {
          languages: {
            ...languages,
            "x-default": languages.en,
          },
        },
      }));
  });

  // ========================================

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
