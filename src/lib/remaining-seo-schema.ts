import { siteConfig } from "@/data/site";
import { accountingSeo } from "@/data/accounting-seo";
import { remainingServiceSeo } from "@/data/remaining-service-seo";
import { remainingPages } from "@/data/remaining-page-seo";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";

function context(locale: Locale, path: string, breadcrumb: string[], service = false) {
  const url = (p: string) => new URL(getLocalizedPathname(p, locale), siteConfig.url).href;
  const pageUrl = url(path);
  const id = (fragment: string) => pageUrl + "#" + fragment;
  const provider = { "@id": siteConfig.url + "/#organization" };
  const trail = service ? [url("/"), url("/services"), pageUrl] : [url("/"), pageUrl];
  return {
    url, pageUrl, id, provider,
    page: { "@id": id("webpage"), url: pageUrl, inLanguage: locale === "ar" ? "ar-AE" : "en-AE", isPartOf: { "@id": url("/") + "#website" }, publisher: provider, breadcrumb: { "@id": id("breadcrumb") } },
    breadcrumbs: { "@type": "BreadcrumbList", "@id": id("breadcrumb"), itemListElement: trail.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: breadcrumb[i], item })) },
  };
}

export function remainingServiceJsonLd(locale: Locale, slug: string) {
  const copy = remainingServiceSeo[locale][slug];
  const ctx = context(locale, "/services/" + slug, copy.breadcrumb, true);
  const { pageUrl, id, provider, url } = ctx;
  const areaServed = [{ "@type": "City", name: locale === "ar" ? "دبي" : "Dubai" }, { "@type": "Country", name: locale === "ar" ? "الإمارات العربية المتحدة" : "United Arab Emirates" }];
  const first = copy.sections[0];
  const scope = copy.sections.find(section => section.id === "scope");
  const offerings = [{ heading: first.heading, body: first.intro ?? copy.hero.description }, ...(scope?.cards ?? [])];
  const ids = [first.id, ...(slug === "feasibility-studies-consultancy" ? ["financial-feasibility", "risk-assessment", "strategic-advice", "result-oriented-solutions"] : slug === "maritime-consultancy" ? ["risk-management", "maritime-operations", "business-development-marketing", "results-oriented-solutions"] : ["ai-implementation", "ai-assessments", "ai-training", "ai-analytics"])];
  const audience = copy.sections.find(section => section.id === "who-we-help")?.cards;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": ["WebPage", "FAQPage"], ...ctx.page, name: copy.hero.heading, description: copy.hero.description, about: { "@id": id("service") },
        mainEntity: copy.faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      ctx.breadcrumbs,
      { "@type": "Service", "@id": id("service"), name: copy.title, serviceType: copy.title, description: copy.hero.description, url: pageUrl, provider, areaServed,
        audience: audience ? audience.map(card => ({ "@type": "BusinessAudience", audienceType: card.heading })) : { "@type": "BusinessAudience", audienceType: locale === "ar" ? "الشركات" : "Businesses" },
        availableChannel: { "@type": "ServiceChannel", serviceUrl: url("/contact") }, subjectOf: { "@id": id("webpage") },
        hasOfferCatalog: { "@id": id("service-catalog") } },
      { "@type": "OfferCatalog", "@id": id("service-catalog"), name: scope?.heading ?? copy.title, itemListElement: offerings.map((_, i) => ({ "@type": "Offer", itemOffered: { "@id": id(ids[i]) } })) },
      ...offerings.map((offer, i) => ({ "@type": "Service", "@id": id(ids[i]), name: offer.heading, serviceType: offer.heading, description: offer.body, provider, areaServed })),
    ],
  };
}

export function advisoryPageJsonLd(locale: Locale, kind: "expertise" | "whyUs" | "contact") {
  const copy = remainingPages[locale][kind];
  const ctx = context(locale, kind === "whyUs" ? "/why-us" : "/" + kind, copy.breadcrumb);
  const { id, provider } = ctx;
  const page = { ...ctx.page, "@type": kind === "contact" ? "ContactPage" : "WebPage", name: copy.hero.heading, description: copy.hero.description, about: provider };
  const industryList = { "@type": "ItemList", "@id": id("industry-solutions"), name: remainingPages[locale].expertise.industryHeading, itemListElement: accountingSeo[locale].industry.cards.map((card, i) => ({ "@type": "ListItem", position: i + 1, name: card.heading, description: card.points.join("; ") })) };
  return { "@context": "https://schema.org", "@graph": [
    { ...page, mainEntity: kind === "expertise" ? { "@id": id("industry-solutions") } : provider },
    ctx.breadcrumbs, ...(kind === "expertise" ? [industryList] : []),
  ] };
}
