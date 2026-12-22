"use client";

import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { translate } from "@/lib/translations";
import { homepageSeo } from "@/data/homepage-seo";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicePath, visibleServices } from "@/data/services";
import { serviceIconByTitle, serviceIcons } from "@/data/sectionIcons";
import Reveal from "./Reveal";
import RevealStagger from "./RevealStagger";
import IconTile from "./IconTile";

interface ServicesPreviewProps {
  limit?: number;
  locale?: Locale;
  homepage?: boolean;
}

export default function ServicesPreview({ limit, locale = "en", homepage = false }: ServicesPreviewProps) {
  const previewServices = limit ? visibleServices.slice(0, limit) : visibleServices;
  const copy = homepageSeo[locale].services;
  const cards: Record<string, { title: string; description: string }> = copy.cards;

  return (
    <section className="section-glass py-12 lg:py-16">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-accent-600">{translate(locale, "At Your Service")}</p>
            <div className="accent-bar mt-4" />
            <h2 className="mt-3 text-2xl font-bold leading-[1.1] tracking-tight text-ink sm:text-3xl lg:text-4xl">
              {homepage ? copy.heading : translate(locale, "Four core service lines")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">
              {homepage ? copy.description : translate(locale, "Corporate tax, outsourced finance, cost control and market advisory sit under Accounting. With them: feasibility studies, maritime consultancy, and innovation.")}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Link
              href={getLocalizedPathname("/services", locale)}
              className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.04em] text-ink hover:text-accent-600"
            >
              {translate(locale, "View all services")}
              <ArrowRight className="rtl:rotate-180 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <RevealStagger className="mt-10 grid gap-5 sm:grid-cols-2">
          {previewServices.map((service, index) => {
            const num = String(index + 1).padStart(2, "0");
            const Icon = serviceIconByTitle[service.title] ?? serviceIcons[index % serviceIcons.length];
            const card = homepage ? cards[servicePath(service.title)] : undefined;

            return (
              <Link
                key={service.title}
                href={getLocalizedPathname(servicePath(service.title), locale)}
                aria-label={locale === "ar" ? `عرض: ${translate(locale, service.title)}` : `View ${service.title}`}
                className="reveal-child corp-card group relative flex cursor-pointer flex-col overflow-hidden p-6 outline-none transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent-500/40 md:p-8"
              >
                <span className="ghost-numeral absolute -right-1 -top-2 select-none text-7xl transition-colors duration-500">
                  {num}
                </span>

                <div className="relative flex items-start justify-between gap-4">
                  <IconTile icon={Icon} size="lg" variant="solid" />
                  <span
                    aria-hidden
                    className="flex h-9 w-9 items-center justify-center rounded-sm border border-platinum text-brand-700 transition-all duration-500 group-hover:border-accent-500 group-hover:text-accent-600"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div className="relative mt-6 flex flex-1 flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">
                    {translate(locale, "Practice /")} {num}
                  </p>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">
                    {card?.title ?? translate(locale, service.title)}
                  </h3>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed text-mute ${homepage ? "" : "line-clamp-3"}`}>
                    {card?.description ?? translate(locale, service.description)}
                  </p>
                </div>
              </Link>
            );
          })}
        </RevealStagger>
      </div>

    </section>
  );
}
