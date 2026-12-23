import { getLocalizedPathname, type Locale } from "@/lib/i18n";
import { homepageSeo } from "@/data/homepage-seo";
import { translate } from "@/lib/translations";
import Link from "next/link";
import HeroMediaSlideshow from "@/components/HeroMediaSlideshow";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Award,
} from "lucide-react";

export default function Hero({ locale = "en" }: { locale?: Locale }) {
  const copy = homepageSeo[locale];
  return (
    <section className="relative overflow-hidden bg-frost pt-28 pb-8 lg:pt-32 lg:pb-10">
      <div className="pointer-events-none absolute inset-0 pattern-nodes opacity-40" />
      <div className="hero-glow pointer-events-none absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(200,157,68,0.22),transparent_65%)]" />
      <div className="hero-glow pointer-events-none absolute -right-20 bottom-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(200,157,68,0.12),transparent_70%)] [animation-delay:2.5s]" />

      <div className="pointer-events-none absolute bottom-10 left-3 z-20 hidden origin-left -rotate-90 lg:block xl:left-5">
        <p className="hero-side-label whitespace-nowrap text-[10px] font-semibold uppercase text-mute">
          {locale === "ar" ? translate(locale, "Dubai · UAE &nbsp;·&nbsp; Al FATEH") : "Dubai · UAE  ·  Al FATEH"}
        </p>
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          <div className="lg:col-span-6 xl:col-span-6">
            <div
              className="hero-reveal inline-flex items-center gap-2 rounded-full border border-platinum bg-ivory px-3.5 py-1.5 shadow-sm"
              style={{ ["--hero-delay" as string]: "0.05s" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-500" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent-500" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                {copy.hero.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl xl:text-[3.35rem]">
              {locale === "en" ? (
                `${copy.hero.titleStart} ${copy.hero.titleEnd}`
              ) : (
                <>

              <span
                className="hero-reveal inline-block"
                style={{ ["--hero-delay" as string]: "0.16s" }}
              >
                {copy.hero.titleStart}
              </span>{" "}
              <span
                className="hero-reveal inline-block"
                style={{ ["--hero-delay" as string]: "0.3s" }}
              >
                <span className="hero-accent-text">{copy.hero.titleEnd}</span>
              </span>
                </>
              )}
            </h1>

            <p
              className="hero-reveal mt-5 max-w-lg text-base leading-relaxed text-mute sm:text-lg"
              style={{ ["--hero-delay" as string]: "0.56s" }}
            >
              {copy.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={getLocalizedPathname("/contact", locale)}
                className="btn-primary glow-accent hero-cta group"
                style={{ ["--hero-delay" as string]: "0.68s" }}
              >
                {translate(locale, "Get a Consultation")}
                <ArrowRight className="rtl:rotate-180 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                href={getLocalizedPathname("/services", locale)}
                className="btn-outline-dark hero-cta group"
                style={{ ["--hero-delay" as string]: "0.78s" }}
              >
                {translate(locale, "Our Services")}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

          </div>

          <div className="relative lg:col-span-6">
            <div className="hero-frame pointer-events-none absolute -left-3 -top-3 h-16 w-16 border-2 border-accent-500" />
            <div className="hero-frame-delay pointer-events-none absolute -bottom-3 -right-3 h-12 w-12 border border-accent-500/50" />

            <div className="hero-media group relative w-full overflow-hidden border border-platinum bg-ivory shadow-luxe lg:w-[115%] xl:w-[125%]">
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-[420px] xl:h-[450px]">
                <HeroMediaSlideshow locale={locale} />
              </div>

              <div
                className="hero-float absolute left-5 top-5"
                style={{ animationDelay: "1.4s" }}
              >
                <div
                  className="hero-overlay-chip inline-flex items-center gap-2 border border-white/70 bg-ivory/95 px-3 py-1.5 shadow-sm backdrop-blur-sm"
                  style={{ ["--hero-delay" as string]: "0.9s" }}
                >
                  <Zap className="h-3.5 w-3.5 text-accent-500" strokeWidth={2} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                    {translate(locale, "Business Services & Advisory")}
                  </span>
                </div>
              </div>

              <div className="hero-float-alt absolute right-5 top-5 max-w-[180px]">
                <div
                  className="hero-overlay-card border border-white/10 bg-carbon/95 px-3.5 py-3 shadow-luxe backdrop-blur-sm"
                  style={{ ["--hero-delay" as string]: "1.05s" }}
                >
                  <div className="flex items-center gap-2">
                    <Award
                      className="h-3.5 w-3.5 text-accent-400"
                      strokeWidth={1.75}
                    />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-400">
                      {translate(locale, "Keep More of What You Earn")}
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-snug text-white/80">
                    {translate(locale, "Accounting, Feasibility, Maritime, Innovation")}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
