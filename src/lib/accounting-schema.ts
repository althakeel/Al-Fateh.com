import { accountingSeo } from "@/data/accounting-seo";
import { contact } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";

export function accountingServiceJsonLd(locale: Locale) {
  const copy = accountingSeo[locale];
  const url = (path: string) => new URL(getLocalizedPathname(path, locale), siteConfig.url).href;
  const pageUrl = url("/services/accounting-services");
  const id = (fragment: string) => `${pageUrl}#${fragment}`;
  const orgId = `${siteConfig.url}/#organization`;
  const websiteId = `${url("/")}#website`;
  const inLanguage = locale === "ar" ? "ar-AE" : "en-AE";
  const provider = { "@id": orgId };
  const areaServed = [
    { "@type": "City", name: copy.schema.city },
    { "@type": "Country", name: copy.schema.country },
  ];
  const [outsourced, corporate, cost, business] = copy.sections;
  const subservices = [
    { fragment: "outsourced-accounting", name: outsourced.heading, description: outsourced.intro + " " + outsourced.groups.flatMap(group => group.points ?? []).join("; ") + "." },
    { fragment: "corporate-tax-advisory", name: corporate.heading, description: corporate.intro + " " + corporate.note },
    { fragment: "vat-advisory", name: copy.schema.vatName, description: copy.schema.vatDescription },
    { fragment: "cost-accounting", name: cost.heading, description: cost.intro },
    { fragment: "business-advisory", name: business.heading, description: business.intro },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      // Extend the entity declared by RootLayout; do not create a second organization.
      {
        "@id": orgId,
        "@type": "AccountingService",
        name: siteConfig.name,
        alternateName: "Al FATEH Advisory",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          addressCountry: siteConfig.address.country,
        },
        contactPoint: contact.phones
          .filter((phone) => phone.href !== contact.phoneHref)
          .map((phone) => ({
            "@type": "ContactPoint",
            telephone: phone.href.replace(/^tel:/, ""),
            contactType: "customer service",
          })),
      },
      {
        "@type": ["WebPage", "FAQPage"],
        "@id": id("webpage"),
        url: pageUrl,
        name: copy.hero.heading,
        description: copy.hero.description,
        inLanguage,
        isPartOf: { "@id": websiteId },
        publisher: provider,
        breadcrumb: { "@id": id("breadcrumb") },
        about: { "@id": id("service") },
        mainEntity: copy.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": id("breadcrumb"),
        itemListElement: [url("/"), url("/services"), pageUrl].map((item, index) => ({
          "@type": "ListItem", position: index + 1, name: copy.breadcrumb[index], item,
        })),
      },
      {
        "@type": "Service",
        "@id": id("service"),
        name: copy.schema.serviceName,
        serviceType: copy.schema.serviceType,
        description: copy.schema.serviceDescription,
        url: pageUrl,
        provider,
        areaServed,
        audience: { "@type": "BusinessAudience", audienceType: copy.schema.businessAudience },
        availableChannel: { "@type": "ServiceChannel", serviceUrl: url("/contact") },
        subjectOf: { "@id": id("webpage") },
        hasOfferCatalog: { "@id": id("service-catalog") },
      },
      {
        "@type": "OfferCatalog",
        "@id": id("service-catalog"),
        name: copy.schema.catalog,
        itemListElement: subservices.map(({ fragment }) => ({
          "@type": "Offer", itemOffered: { "@id": id(fragment) },
        })),
      },
      ...subservices.map(({ fragment, name, description }) => ({
        "@type": "Service",
        "@id": id(fragment),
        name,
        serviceType: name,
        description,
        provider,
        areaServed,
        ...(fragment === "cost-accounting" ? {
          audience: copy.industry.cards.map(({ heading }) => ({
            "@type": "BusinessAudience", audienceType: heading,
          })),
        } : {}),
      })),
    ],
  };
}
