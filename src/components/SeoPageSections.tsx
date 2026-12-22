import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Plus, Check } from "lucide-react";
import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { translate } from "@/lib/translations";
import { contact } from "@/data/contact";
import { offeringImages } from "@/data/serviceMedia";
import type { SeoCard, SeoCta, SeoFaq, SeoSection } from "@/data/remaining-service-seo";

export function Breadcrumbs({ locale, names, dark = false }: { locale: Locale; names: string[]; dark?: boolean }) {
  return <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className={`text-xs sm:text-sm ${dark ? "text-white/85" : "text-mute"}`}>
    <ol className="flex flex-wrap items-center gap-2">
      {names.map((name, i) => <li key={i} className="flex items-center gap-2">
        {i > 0 && <span className="rtl:rotate-180" aria-hidden="true">›</span>}
        {i === names.length - 1 ? <span aria-current="page" className="font-semibold">{name}</span> :
          <Link className="hover:underline" href={getLocalizedPathname(i === 0 ? "/" : "/services", locale)}>{name}</Link>}
      </li>)}
    </ol>
  </nav>;
}

export function SectionHeading({ heading, intro }: { heading: string; intro?: string }) {
  return <div className="max-w-4xl">
    <div className="accent-bar mb-4" />
    <h2 className="text-2xl font-bold leading-tight text-ink sm:text-3xl lg:text-4xl">{heading}</h2>
    {intro && <p className="mt-4 max-w-3xl text-[15px] leading-8 text-mute">{intro}</p>}
  </div>;
}

export function AdvisoryLink({ locale, cta }: { locale: Locale; cta: SeoCta }) {
  const className = "btn-primary inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center";
  return cta.kind === "whatsapp" ? <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={className}>
    <MessageCircle aria-hidden className="h-4 w-4 shrink-0" />{cta.label}
  </a> : <Link href={getLocalizedPathname("/contact", locale)} className={className}>
    {cta.label}<ArrowRight aria-hidden className="h-4 w-4 shrink-0 rtl:rotate-180" />
  </Link>;
}

export function Points({ points }: { points: string[] }) {
  return <ul className="mt-4 space-y-2.5">
    {points.map(point => <li key={point} className="flex items-start gap-3 text-[15px] leading-7 text-mute">
      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-600" /><span>{point}</span>
    </li>)}
  </ul>;
}

export function ContentCards({ cards, columns = 2, icons }: { cards: SeoCard[]; columns?: 2 | 3; icons?: ReactNode[] }) {
  return <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
    {cards.map((card, index) => <article key={card.heading} className="corp-card flex h-full flex-col p-6 md:p-7">
      {icons?.[index] && <div className="mb-4">{icons[index]}</div>}
      <h3 className="text-lg font-bold leading-snug text-ink">{card.heading}</h3>
      <span className="mt-3 block h-px w-10 bg-accent-500" aria-hidden />
      <p className="mt-4 text-[15px] leading-7 text-mute">{card.body}</p>
    </article>)}
  </div>;
}

export function ProcessCards({ steps }: { steps: SeoCard[] }) {
  return <ol className={`mt-8 grid gap-4 sm:grid-cols-2 ${steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
    {steps.map((step, index) => <li key={step.heading} className="h-full border border-platinum bg-white p-5 sm:p-6">
      <span aria-hidden className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F0E3] text-sm font-bold text-accent-600">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="text-base font-bold leading-snug text-ink">{step.heading}</h3>
      <p className="mt-3 text-sm leading-7 text-mute">{step.body}</p>
    </li>)}
  </ol>;
}

export function ServiceSection({ section, locale, alternate }: { section: SeoSection; locale: Locale; alternate: boolean }) {
  const media = section.media ? offeringImages[section.media] : undefined;
  return <section id={section.id} className={`scroll-mt-36 border-t border-platinum py-14 md:py-20 ${alternate ? "bg-ivory" : "bg-frost"}`}>
    <div className="container-x">
      {media ? <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7"><SectionHeading heading={section.heading} intro={section.intro} /></div>
        <div className="relative aspect-[16/10] overflow-hidden lg:col-span-5">
          <Image src={media.src} alt={translate(locale, media.alt)} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </div> : <SectionHeading heading={section.heading} intro={section.intro} />}
      {section.cards && <ContentCards cards={section.cards} columns={section.cards.length === 4 ? 2 : 3} />}
      {section.points && <div className="mt-7 max-w-4xl border border-platinum bg-white p-6"><Points points={section.points} /></div>}
      {section.steps && <ProcessCards steps={section.steps} />}
      {section.comparison && <div className="mt-8 overflow-hidden border border-platinum bg-white">
        <table className="block w-full table-fixed text-start text-sm leading-7 sm:table">
          <thead className="sr-only bg-carbon text-white sm:not-sr-only"><tr>{section.columns?.map((name, i) => <th key={name} scope="col" className={`px-3 py-4 text-start sm:px-6 ${i === 0 ? "w-[42%]" : ""}`}>{name}</th>)}</tr></thead>
          <tbody className="block sm:table-row-group">{section.comparison.map(row => <tr key={row.heading} className="block border-t border-platinum sm:table-row"><th scope="row" className="block break-words px-4 pt-4 text-start font-semibold text-ink sm:table-cell sm:px-6 sm:py-5">{row.heading}</th><td className="block break-words px-4 pb-5 pt-2 text-mute sm:table-cell sm:px-6 sm:py-5">{row.body}</td></tr>)}</tbody>
        </table>
      </div>}
      {section.cta && <div className="mt-8"><AdvisoryLink locale={locale} cta={section.cta} /></div>}
    </div>
  </section>;
}

function FaqAnswer({ faq, locale }: { faq: SeoFaq; locale: Locale }) {
  const at = faq.link ? faq.answer.indexOf(faq.link.text) : -1;
  if (!faq.link || at < 0) return <>{faq.answer}</>;
  return <>{faq.answer.slice(0, at)}<Link href={getLocalizedPathname(faq.link.path, locale)} className="font-semibold text-accent-600 underline underline-offset-2">{faq.link.text}</Link>{faq.answer.slice(at + faq.link.text.length)}</>;
}

export function ServiceFaq({ heading, faqs, locale }: { heading: string; faqs: SeoFaq[]; locale: Locale }) {
  return <section id="faq" aria-labelledby="service-faq-heading" className="scroll-mt-36 bg-[#F7F7F5] py-14 lg:py-20">
    <div className="container-x">
      <h2 id="service-faq-heading" className="text-3xl font-bold leading-tight text-ink md:text-4xl">{heading}</h2>
      <div className="accent-bar mb-9 mt-4" />
      <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
        {faqs.map(faq => <details key={faq.question} name="service-faq" className="group overflow-hidden rounded-xl border border-[#E5E3DC] bg-white transition-colors hover:border-accent-500/60 open:border-accent-500/60">
          <summary className="flex min-h-[96px] cursor-pointer list-none items-center px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500 sm:px-6 [&::-webkit-details-marker]:hidden">
            <h3 className="flex w-full items-center justify-between gap-4 text-start text-[15px] font-semibold leading-relaxed text-ink sm:text-base">
              <span>{faq.question}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F0E3] text-[#A88939] group-open:bg-accent-500 group-open:text-white"><Plus aria-hidden className="h-4 w-4 motion-safe:transition-transform group-open:rotate-45" /></span>
            </h3>
          </summary>
          <div className="px-5 pb-6 sm:px-6"><div className="mb-4 border-t border-[#E5E3DC]" /><p className="text-[15px] leading-7 text-mute"><FaqAnswer faq={faq} locale={locale} /></p></div>
        </details>)}
      </div>
    </div>
  </section>;
}
