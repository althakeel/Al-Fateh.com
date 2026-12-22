"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { remainingPages } from "@/data/remaining-page-seo";
function pageFinal(pathname: string | null, locale: Locale) {
  const path = (pathname ?? "").replace(/\/+$/, "");
  if (path === "/" + locale + "/expertise") return remainingPages[locale].expertise.final;
  if (path === "/" + locale + "/why-us") return remainingPages[locale].whyUs.final;
  return undefined;
}
export function AdvisoryFooterButtonLabel({ locale, fallback, kind }: { locale: Locale; fallback: string; kind: "primary" | "secondary" }) {
  const pathname = usePathname();
  return <>{pageFinal(pathname, locale)?.[kind] ?? fallback}</>;
}

type AdvisoryCopy = { heading: string; description: string };

export default function AccountingFooterCopy({
  locale,
  regular,
  accounting,
}: {
  locale: Locale;
  regular: AdvisoryCopy;
  accounting: AdvisoryCopy;
}) {
  const pathname = usePathname();
  const copy = /^\/(?:en|ar)\/services\/accounting-services\/?$/.test(pathname ?? "") ? accounting : pageFinal(pathname, locale) ?? regular;

  return (
    <>
      <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.02] tracking-tight text-white sm:text-4xl lg:text-[3.2rem]">
        {copy.heading}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
        {copy.description}
      </p>
    </>
  );
}
