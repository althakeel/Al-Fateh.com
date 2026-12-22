import type { Metadata } from "next";
import { siteConfig, type PageSeoInput } from "@/data/site";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/seo";
import { translate } from "@/lib/translations";

// English SEO metadata overrides.
const englishSeo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Accounting & Bookkeeping Consultancy Advisory | Financial Services Dubai",
    description:
      "Al Fateh Advisory helps UAE businesses grow through accounting, Bookkeeping, financial consulting, feasibility studies, maritime advisory and AI consultancy. Enquire Today.",
  },

  "/services/accounting-services": {
    title: "Outsourced Accounting Bookkeeping Services | Corporate Tax Consultants Dubai",
    description:
      "Alfateh accounting and bookkeeping firm offers outsourced finance, bookkeeping, cost accounting, corporate tax and VAT compliance support for businesses in Dubai and across the UAE.",
  },

  "/services/feasibility-studies-consultancy": {
    title: "Business & Financial Feasibility Study Consultants Services in Dubai",
    description:
      "Al Fateh offers financial feasibility study services in Dubai for businesses to make informed investment decisions, covering market research, project costs, risks and expected returns across the UAE.",
  },

  "/services/maritime-consultancy": {
    title: "Maritime Consultancy Services And Shipping Business Advisory Dubai",
    description:
      "Get advice on shipping businesses on commercial strategy, risk management, operational efficiency and maritime market positioning with Al Fateh Financial Advisory in Dubai, UAE.",
  },

  "/services/innovation-and-artificial-intelligence-consultancy": {
    title: "Artificial Intelligence Consultancy Dubai | Innovation, Strategy & Implementation",
    description:
      "We help UAE businesses adopt artificial intelligence through strategy consulting, AI assessments, programme implementation, training and analytics at Al Fateh - trusted Financial Advisors in Dubai, UAE.",
  },

  "/about": {
    title: "About Al FATEH Advisory | Dubai Business Consultants",
    description:
      "Meet Al FATEH Advisory, a Dubai-based finance and business partner helping UAE companies manage tax obligations, control costs and make informed decisions.",
  },

  "/services": {
    title: "Business Consulting Services in Dubai | Al FATEH Advisory",
    description:
      "Explore Al FATEH's advisory practices in Dubai: accounting, feasibility studies, maritime consultancy and AI. Find the right support for your business.",
  },

  "/expertise": {
    title: "Industry Cost & Profitability Solutions Dubai | Al FATEH",
    description:
      "Al FATEH helps UAE businesses analyse costs and improve margins across construction, healthcare, hospitality, automotive, retail and manufacturing sectors.",
  },

  "/why-us": {
    title: "Why Choose Al FATEH Advisory in Dubai, UAE",
    description:
      "Discover how Al FATEH supports businesses with clear financial records, tax readiness, cost visibility, management reporting and advisory services.",
  },

  "/blog": {
    title: "UAE Accounting, Tax & Business Insights | Al FATEH Blog",
    description:
      "Explore practical UAE accounting, VAT, corporate tax and financial management guides from Al FATEH Advisory. Make more informed business decisions.",
  },

  "/contact": {
    title: "Contact Al FATEH Advisory | Business Consultation in Dubai, UAE",
    description:
      "Book a consultation with Al FATEH at Al Saqr Business Tower, Sheikh Zayed Road, Dubai. Call +971 52 804 6699 or email info@efateh.com for an appointment.",
  },
};

export function createLocalizedMetadata({
  locale,
  ...input
}: PageSeoInput & { locale: Locale }): Metadata {
  const normalizedPath = input.path.replace(/\/+$/, "") || "/";

  const override =
    locale === "en" ? englishSeo[normalizedPath] : undefined;

  const title = override?.title ?? translate(locale, input.title);

  const description =
    override?.description ?? translate(locale, input.description);

  const imageAlt = translate(
    locale,
    input.imageAlt ?? siteConfig.ogImageAlt
  );

  const metadata = createPageMetadata({
    ...input,
    title,
    description,
    imageAlt,
    keywords: input.keywords?.map((keyword) =>
      translate(locale, keyword)
    ),
  });

  const en = new URL(
    getLocalizedPathname(input.path, "en"),
    siteConfig.url
  ).href;

  const ar = new URL(
    getLocalizedPathname(input.path, "ar"),
    siteConfig.url
  ).href;

  const canonical = locale === "ar" ? ar : en;

  const arabicTitle =
    (input.path === "/" || title.trim().endsWith("| الفاتح")) ? title : `${title} | الفاتح`;

  const socialTitle =
    locale === "ar"
      ? arabicTitle
      : override?.title ?? metadata.openGraph?.title;

  return {
    ...metadata,

    title:
      locale === "ar"
        ? { absolute: arabicTitle }
        : override
          ? { absolute: override.title }
          : metadata.title,

    description,

    alternates: {
      canonical,
      languages: {
        en,
        ar,
        "x-default": en,
      },
    },

    openGraph: {
      ...metadata.openGraph,
      title: socialTitle,
      description,
      url: canonical,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? "en_AE" : "ar_AE",
    },

    twitter: {
      ...metadata.twitter,
      title: socialTitle,
      description,
    },
  };
}
