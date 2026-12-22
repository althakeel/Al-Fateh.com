import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { translate } from "@/lib/translations";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Plus } from "lucide-react";
import { accountingSeo, type AccountingGroup } from "@/data/accounting-seo";
import { contact } from "@/data/contact";
import { offeringImages, serviceImages, serviceShortLabels } from "@/data/serviceMedia";
import { servicePath, visibleServices } from "@/data/services";
import { expertiseIcons } from "@/data/sectionIcons";
import IconTile from "./IconTile";

const accountingTitle = "Accounting Services";

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {points.map((point) => (
        <li key={point} className="flex gap-3 text-sm leading-7 text-brand-900/75 md:text-[15px]">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

function ContentCard({ group }: { group: AccountingGroup }) {
  return (
    <div className="flex h-full flex-col border border-brand-900/10 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(15,39,68,0.45)] md:p-7">
      <h3 className="text-lg font-bold leading-snug text-brand-900">{group.heading}</h3>
      <span aria-hidden className="mt-3 block h-px w-10 bg-accent-500" />
      {group.body && <p className="mt-4 text-sm leading-7 text-brand-900/75 md:text-[15px]">{group.body}</p>}
      {group.points && <Points points={group.points} />}
    </div>
  );
}

function ConsultationLink({ label, locale, whatsapp = false }: { label: string; locale: Locale; whatsapp?: boolean }) {
  const classes = "btn-primary group inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center";
  return whatsapp ? (
    <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={classes}>
      <MessageCircle aria-hidden className="h-4 w-4 shrink-0" />
      {label}
    </a>
  ) : (
    <Link href={getLocalizedPathname("/contact", locale)} className={classes}>
      {label}
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 rtl:rotate-180" />
    </Link>
  );
}

export default function AccountingServiceDetail({ locale, index }: { locale: Locale; index: number }) {
  const copy = accountingSeo[locale];
  const hero = serviceImages[accountingTitle];
  const previous = visibleServices[(index + visibleServices.length - 1) % visibleServices.length];
  const next = visibleServices[(index + 1) % visibleServices.length];

  return (
    <div data-accounting-seo="v1">
      <section className="relative min-h-[420px] overflow-hidden bg-brand-900 text-white md:min-h-[480px]">
        {hero && (
          <Image
            src={hero.src}
            alt={translate(locale, hero.alt)}
            fill
            priority
            sizes="100vw"
            className={hero.fit === "contain" ? "bg-white object-contain" : "object-cover object-center"}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-brand-900/95 via-brand-900/85 to-brand-900/40" />
        <div className="container-x relative z-10 pb-14 pt-8 md:pb-20 md:pt-12">
          <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className="mb-8 text-sm text-white/80">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link href={getLocalizedPathname("/", locale)} className="hover:text-white hover:underline">{copy.breadcrumb[0]}</Link></li>
              <li aria-hidden>›</li>
              <li><Link href={getLocalizedPathname("/services", locale)} className="hover:text-white hover:underline">{copy.breadcrumb[1]}</Link></li>
              <li aria-hidden>›</li>
              <li aria-current="page" className="font-medium text-white">{copy.breadcrumb[2]}</li>
            </ol>
          </nav>
          <p className="mb-4 text-sm font-semibold text-accent-400">{copy.hero.tagline}</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-[1.08] text-white md:text-4xl lg:text-5xl">{copy.hero.heading}</h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-8 text-white/90 md:text-base">{copy.hero.description}</p>
          <div className="mt-7">
            <ConsultationLink label={copy.hero.cta} locale={locale} />
          </div>
        </div>
      </section>

      <nav aria-label={copy.nav.onPage} className="border-b border-accent-500/15 bg-frost">
        <div className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:thin]">
          {copy.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="shrink-0 rounded-full border border-transparent bg-white px-4 py-2 text-xs font-semibold text-brand-900/80 hover:border-accent-500/40">
              {section.heading}
            </a>
          ))}
          <a href="#industry-solutions" className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-900/80">{copy.nav.industry}</a>
          <a href="#faq" className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-900/80">{copy.nav.faq}</a>
        </div>
      </nav>

      <div id="scope" className="bg-frost py-14 md:py-16">
        <div className="container-x flex flex-col gap-14 md:gap-20">
          {copy.sections.map((section, sectionIndex) => {
            const image = offeringImages[section.media] ?? hero;
            const reverse = sectionIndex % 2 === 1;
            return (
              <section key={section.id} id={section.id} className="scroll-mt-44 border-t border-brand-900/10 pt-12 first:border-t-0 first:pt-0">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={reverse ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                    <div className="accent-bar mb-4" />
                    <h2 className="text-2xl font-bold leading-tight text-brand-900 md:text-3xl lg:text-4xl">{section.heading}</h2>
                    <p className="mt-4 max-w-2xl text-[15px] leading-8 text-brand-900/80">{section.intro}</p>
                    {section.note && section.id === "corporate-tax-and-tax-advisory" && (
                      <p className="mt-4 border-s-2 border-accent-500/60 ps-4 text-sm leading-7 text-brand-900/75">{section.note}</p>
                    )}
                  </div>
                  {image && (
                    <div className={`relative aspect-[16/10] overflow-hidden bg-brand-900/5 lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                      <Image src={image.src} alt={translate(locale, image.alt)} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                    </div>
                  )}
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {section.groups.map((group) => <ContentCard key={group.heading} group={group} />)}
                </div>
                {section.note && section.id !== "corporate-tax-and-tax-advisory" && (
                  <p className="mt-5 border-s-2 border-accent-500/60 ps-4 text-sm leading-7 text-brand-900/75">{section.note}</p>
                )}
                <div className="mt-7"><ConsultationLink label={section.cta} locale={locale} whatsapp={section.whatsapp} /></div>
              </section>
            );
          })}
        </div>
      </div>

      <section id="industry-solutions" className="scroll-mt-44 border-t border-brand-900/10 bg-ivory py-14 md:py-20">
        <div className="container-x">
          <div className="accent-bar mb-4" />
          <h2 className="max-w-3xl text-3xl font-bold leading-tight text-brand-900 md:text-4xl">{copy.industry.heading}</h2>
          <p className="mt-4 max-w-4xl text-[15px] leading-8 text-brand-900/80">{copy.industry.intro}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.industry.cards.map((industry, industryIndex) => (
              <article key={industry.heading} className="corp-card p-6 md:p-7">
                {expertiseIcons[industryIndex] && <IconTile icon={expertiseIcons[industryIndex]} size="md" variant="solid" />}
                <h3 className="mt-4 text-lg font-bold leading-snug text-brand-900">{industry.heading}</h3>
                <Points points={industry.points} />
              </article>
            ))}
            <div className="flex flex-col justify-center gap-5 border border-accent-500/20 bg-brand-900 p-6 text-white sm:col-span-1 lg:col-span-2 md:p-8">
              <p className="max-w-2xl text-base leading-8 text-white/90">{copy.industry.note}</p>
              <div><ConsultationLink label={copy.industry.cta} locale={locale} /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="accounting-faq-heading" className="scroll-mt-44 bg-[#F7F7F5] py-14 lg:py-20">
        <div className="container-x">
          <h2 id="accounting-faq-heading" className="text-3xl font-bold leading-tight tracking-tight text-brand-900 md:text-4xl">{copy.faqHeading}</h2>
          <div className="accent-bar mb-9 mt-4" />
          <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
            {copy.faqs.map(({ question, answer }) => (
              <details key={question} name="accounting-faq" className="group overflow-hidden rounded-xl border border-[#E5E3DC] bg-white transition-colors hover:border-accent-500/60 open:border-accent-500/60">
                <summary className="flex min-h-[96px] cursor-pointer list-none items-center px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="flex w-full items-center justify-between gap-4 text-start text-[15px] font-semibold leading-relaxed text-brand-900 sm:text-base">
                    <span>{question}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F0E3] text-[#A88939] transition-colors group-open:bg-accent-500 group-open:text-white">
                      <Plus aria-hidden className="h-4 w-4 motion-safe:transition-transform group-open:rotate-45" />
                    </span>
                  </h3>
                </summary>
                <div className="px-5 pb-6 sm:px-6">
                  <div className="mb-4 border-t border-[#E5E3DC]" />
                  <p className="text-[15px] leading-7 text-brand-900/75">{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label={copy.nav.more} className="border-t border-platinum bg-frost">
        <div className="container-x grid sm:grid-cols-2">
          {[{ service: previous, label: copy.nav.previous, back: true }, { service: next, label: copy.nav.next, back: false }].map(({ service, label, back }) => (
            <Link key={label} href={getLocalizedPathname(servicePath(service.title), locale)} className={`flex items-center gap-4 py-7 text-brand-900 ${back ? "border-b border-platinum sm:border-b-0 sm:border-e sm:pe-8" : "justify-end text-end sm:ps-8"}`}>
              {back && <ArrowLeft aria-hidden className="h-5 w-5 shrink-0 text-accent-600 rtl:rotate-180" />}
              <span><span className="block text-xs text-mute">{label}</span><span className="mt-1 block font-semibold">{translate(locale, serviceShortLabels[service.title] ?? service.title)}</span></span>
              {!back && <ArrowRight aria-hidden className="h-5 w-5 shrink-0 text-accent-600 rtl:rotate-180" />}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
