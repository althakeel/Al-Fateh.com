import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { accountingSeo } from "@/data/accounting-seo";
import { remainingPages } from "@/data/remaining-page-seo";
import { expertiseIcons, whyUsIcons } from "@/data/sectionIcons";
import IconTile from "./IconTile";
import { ContentCards, Points, ProcessCards, SectionHeading } from "./SeoPageSections";

export function ExpertiseSeoContent({ locale }: { locale: Locale }) {
  const copy = remainingPages[locale].expertise;
  const industries = accountingSeo[locale].industry.cards;
  return <>
    <section id="industry-solutions" className="scroll-mt-36 bg-frost py-14 md:py-20">
      <div className="container-x">
        <SectionHeading heading={copy.industryHeading} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => <article key={industry.heading} className="corp-card p-6 md:p-7">
            {expertiseIcons[index] && <IconTile icon={expertiseIcons[index]} size="md" variant="solid" />}
            <h3 className="mt-4 text-lg font-bold leading-snug text-ink">{industry.heading}</h3>
            <Points points={industry.points} />
          </article>)}
          <article className="flex flex-col justify-center border border-accent-500/30 bg-carbon p-6 text-white sm:col-span-1 lg:col-span-2 md:p-8">
            <h3 className="text-xl font-bold text-white">{copy.otherHeading}</h3>
            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-white/85">{copy.otherBody}</p>
          </article>
        </div>
      </div>
    </section>
    <section className="bg-ivory py-14 md:py-20">
      <div className="container-x">
        <SectionHeading heading={copy.stepsHeading} />
        <ProcessCards steps={copy.steps} />
        <Link href={getLocalizedPathname("/services/accounting-services", locale) + "#cost-accounting-and-cost-control"} className="mt-8 inline-flex items-center gap-2 font-semibold text-accent-600 underline underline-offset-4">{copy.accountingLink}<ArrowRight aria-hidden className="h-4 w-4 shrink-0 rtl:rotate-180" /></Link>
      </div>
    </section>
  </>;
}

export const advisorySlugs = ["accounting-services", "feasibility-studies-consultancy", "maritime-consultancy", "innovation-and-artificial-intelligence-consultancy"];

export function WhyUsSeoContent({ locale }: { locale: Locale }) {
  const copy = remainingPages[locale].whyUs;
  return <>
    <section className="bg-frost py-14 md:py-20"><div className="container-x">
      <SectionHeading heading={copy.benefitsHeading} />
      <ContentCards cards={copy.benefits} columns={3} icons={copy.benefits.map((_, i) => whyUsIcons[i] && <IconTile key={i} icon={whyUsIcons[i]} size="md" variant="solid" />)} />
    </div></section>
    <section className="bg-ivory py-14 md:py-20"><div className="container-x">
      <SectionHeading heading={copy.servicesHeading} intro={copy.servicesIntro} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {copy.services.map((name, i) => <Link key={name} href={getLocalizedPathname("/services/" + advisorySlugs[i], locale)} className="corp-card group flex min-h-24 items-center justify-between gap-4 p-6 text-ink hover:border-accent-500">
          <h3 className="text-base font-bold sm:text-lg">{name}</h3><ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-accent-600 rtl:rotate-180" />
        </Link>)}
      </div>
    </div></section>
  </>;
}
