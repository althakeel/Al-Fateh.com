import { translate } from "@/lib/translations";
import { createLocalizedMetadata } from "@/lib/localized-seo";
import { requireLocale } from "@/lib/route-locale";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { WhyUsSeoContent } from "@/components/SeoAdvisoryPages";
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
    title: "Why Choose Us",
    description:
      "What clients can expect: clear financial records, tax readiness, cost visibility, management reporting, strategic insight and flexible support, tailored to the agreed scope.",
    path: "/why-us",
    image: "/images/studio/Strategic Advice(new).png",
    imageAlt: "Business strategy chart under review",
    keywords: [
      "why choose Al FATEH",
      "tax readiness",
      "cost visibility",
      "management reporting",
    ],
  });
}

export default async function WhyUsPage({ params }: PageProps) {
  const locale = requireLocale((await params).locale);
  const copy = remainingPages[locale].whyUs;
  return (
    <>
      <JsonLd data={advisoryPageJsonLd(locale, "whyUs")} />
      <PageHero
        breadcrumb={<Breadcrumbs locale={locale} names={copy.breadcrumb} />}
        eyebrow={copy.hero.tagline}
        title={copy.hero.heading}
        description={copy.hero.description}
        image="/images/studio/Strategic Advice(new).png"
        imageAlt={translate(locale, "Business strategy chart under review")}
        imagePosition="object-center"
      />
      <WhyUsSeoContent locale={locale} />
    </>
  );
}
