import { translate } from "@/lib/translations";
import { createLocalizedMetadata } from "@/lib/localized-seo";
import { requireLocale } from "@/lib/route-locale";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { ExpertiseSeoContent } from "@/components/SeoAdvisoryPages";
import JsonLd from "@/components/JsonLd";
import { advisoryPageJsonLd } from "@/lib/remaining-seo-schema";
import { remainingPages } from "@/data/remaining-page-seo";
import { Breadcrumbs } from "@/components/SeoPageSections";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return createLocalizedMetadata({
    locale,
    title: "Our Expertise",
    description:
      "Industry cost solutions for construction, healthcare, clinics, automotive, hospitality, trading and manufacturing. Tailored to each sector’s operational model and available data.",
    path: "/expertise",
    image: "/images/studio/Industry Solutions(new).jpg",
    imageAlt: "Industry solutions meeting",
    keywords: [
      "construction cost control",
      "healthcare cost analysis",
      "hospitality costing",
      "manufacturing cost accounting",
    ],
  });
}

export default async function ExpertisePage({ params }: PageProps) {
  const locale = requireLocale((await params).locale);
  const copy = remainingPages[locale].expertise;
  return (
    <>
      <JsonLd data={advisoryPageJsonLd(locale, "expertise")} />
      <PageHero
        breadcrumb={<Breadcrumbs locale={locale} names={copy.breadcrumb} />}
        eyebrow={copy.hero.tagline}
        title={copy.hero.heading}
        description={copy.hero.description}
        image="/images/studio/Industry Solutions(new).jpg"
        imageAlt={translate(locale, "Industry solutions meeting")}
        imagePosition="object-center"
      />
      <ExpertiseSeoContent locale={locale} />
    </>
  );
}
