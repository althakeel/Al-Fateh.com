import { translate } from "@/lib/translations";
import { createLocalizedMetadata } from "@/lib/localized-seo";
import { requireLocale } from "@/lib/route-locale";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import RemainingServiceDetail from "@/components/RemainingServiceDetail";
import { remainingServiceSeo } from "@/data/remaining-service-seo";
import { remainingServiceJsonLd } from "@/lib/remaining-seo-schema";
import AccountingServiceDetail from "@/components/AccountingServiceDetail";
import { accountingSeo } from "@/data/accounting-seo";
import { accountingServiceJsonLd } from "@/lib/accounting-schema";
import JsonLd from "@/components/JsonLd";
import { serviceImages } from "@/data/serviceMedia";
import {
  getVisibleServiceBySlug,
  servicePath,
  serviceSlug,
  visibleServices,
} from "@/data/services";
import { serviceFaqs } from "@/data/serviceFaqs";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

interface ServicePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return visibleServices.map((service) => ({ slug: serviceSlug(service.title) }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug, locale: requestedLocale } = await params;
  const locale = requireLocale(requestedLocale);
  const service = getVisibleServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found", robots: { index: false, follow: false } };
  }

  const image = serviceImages[service.title];
  const updated = remainingServiceSeo[locale][slug];
  if (updated) {
    const base = createLocalizedMetadata({
      locale, title: updated.meta.title, description: updated.meta.description,
      path: servicePath(service.title), image: image?.src, imageAlt: image?.alt,
      keywords: updated.keywords,
    });
    return {
      ...base, title: { absolute: updated.meta.title }, description: updated.meta.description,
      openGraph: { ...base.openGraph, title: updated.meta.title, description: updated.meta.description },
      twitter: { ...base.twitter, title: updated.meta.title, description: updated.meta.description },
    };
  }

  const isAccounting = slug === "accounting-services";
  const accounting = accountingSeo[locale];
  const metadata = createLocalizedMetadata({
    locale,
    title: isAccounting ? accounting.meta.title : service.title,
    description: isAccounting ? accounting.meta.description : service.description,
    path: servicePath(service.title),
    image: image?.src,
    imageAlt: image?.alt,
    keywords: [service.title, "Al FATEH consultancy", "Dubai advisory"],
  });

  if (!isAccounting) return metadata;

  // Exact approved English title; independently localized Arabic title and description.
  return {
    ...metadata,
    title: { absolute: accounting.meta.title },
    description: accounting.meta.description,
    openGraph: { ...metadata.openGraph, title: accounting.meta.title, description: accounting.meta.description },
    twitter: { ...metadata.twitter, title: accounting.meta.title, description: accounting.meta.description },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug, locale: requestedLocale } = await params;
  const locale = requireLocale(requestedLocale);
  const service = getVisibleServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const index = visibleServices.findIndex((item) => item.title === service.title);

  if (remainingServiceSeo[locale][slug]) {
    return <>
      <JsonLd data={remainingServiceJsonLd(locale, slug)} />
      <RemainingServiceDetail locale={locale} slug={slug} index={index} />
    </>;
  }

  if (slug === "accounting-services") {
    return (
      <>
        <JsonLd data={accountingServiceJsonLd(locale)} />
        <AccountingServiceDetail locale={locale} index={index} />
      </>
    );
  }

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: servicePath(service.title) },
          ], locale),
          ...(serviceFaqs[service.title]
            ? [faqJsonLd(serviceFaqs[service.title].map(({ question, answer }) => ({
                question: translate(locale, question),
                answer: translate(locale, answer),
              })))]
            : []),
        ]}
      />
      <ServiceDetail locale={locale} service={service} index={index} />
    </>
  );
}
