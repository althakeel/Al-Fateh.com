import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { translate } from "@/lib/translations";
import { servicePath, visibleServices } from "@/data/services";
import { serviceImages, serviceShortLabels } from "@/data/serviceMedia";
import { remainingServiceSeo } from "@/data/remaining-service-seo";
import { remainingPages } from "@/data/remaining-page-seo";
import { AdvisoryLink, Breadcrumbs, ServiceSection, ServiceFaq } from "./SeoPageSections";

export default function RemainingServiceDetail({ locale, slug, index }: { locale: Locale; slug: string; index: number }) {
  const copy = remainingServiceSeo[locale][slug];
  const ui = remainingPages[locale].ui;
  const hero = serviceImages[copy.title] ?? serviceImages[visibleServices[index].title];
  const previous = visibleServices[(index + visibleServices.length - 1) % visibleServices.length];
  const next = visibleServices[(index + 1) % visibleServices.length];
  return <div data-remaining-service-seo={slug}>
    <section className="relative min-h-[420px] overflow-hidden bg-brand-900 text-white md:min-h-[480px]">
      {hero && <Image src={hero.src} alt={translate(locale, hero.alt)} fill priority sizes="100vw" className="object-cover object-center" />}
      <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-brand-900/95 via-brand-900/85 to-brand-900/45" />
      <div className="container-x relative z-10 pb-14 pt-8 md:pb-20 md:pt-12">
        <div className="mb-8"><Breadcrumbs locale={locale} names={copy.breadcrumb} dark /></div>
        <p className="mb-4 text-sm font-semibold text-accent-400">{copy.hero.tagline}</p>
        <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] text-white md:text-4xl lg:text-5xl">{copy.hero.heading}</h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-8 text-white/90 md:text-base">{copy.hero.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <AdvisoryLink locale={locale} cta={{ label: copy.primary, kind: "contact" }} />
          <a href="#scope" className="btn-outline-light inline-flex max-w-full items-center justify-center whitespace-normal text-center">{copy.secondary}<ArrowRight aria-hidden className="h-4 w-4 shrink-0 rtl:rotate-180" /></a>
        </div>
      </div>
    </section>
    <nav aria-label={ui.onPage} className="border-b border-accent-500/15 bg-frost">
      <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:thin]">
        {copy.sections.map(section => <a key={section.id} href={`#${section.id}`} className="shrink-0 rounded-full border border-transparent bg-white px-4 py-2 text-xs font-semibold text-brand-900/80 hover:border-accent-500/40">{section.heading}</a>)}
        <a href="#faq" className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-900/80">{ui.faq}</a>
      </div>
    </nav>
    {copy.sections.map((section, i) => <ServiceSection key={section.id} section={section} alternate={i % 2 === 1} locale={locale} />)}
    <ServiceFaq heading={ui.faq} faqs={copy.faqs} locale={locale} />
    <nav aria-label={ui.more} className="border-t border-platinum bg-frost">
      <div className="container-x grid sm:grid-cols-2">
        {[{ service: previous, label: ui.previous, back: true }, { service: next, label: ui.next, back: false }].map(({service, label, back}) => <Link key={label} href={getLocalizedPathname(servicePath(service.title), locale)} className={`flex items-center gap-4 py-7 text-brand-900 ${back ? "border-b border-platinum sm:border-b-0 sm:border-e sm:pe-8" : "justify-end text-end sm:ps-8"}`}>
          {back && <ArrowLeft aria-hidden className="h-5 w-5 shrink-0 text-accent-600 rtl:rotate-180" />}
          <span><span className="block text-xs text-mute">{label}</span><span className="mt-1 block font-semibold">{translate(locale, serviceShortLabels[service.title] ?? service.title)}</span></span>
          {!back && <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-accent-600 rtl:rotate-180" />}
        </Link>)}
      </div>
    </nav>
  </div>;
}
