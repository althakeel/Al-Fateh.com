import { type Locale } from "@/lib/i18n";
import { homepageSeo } from "@/data/homepage-seo";
import { translate } from "@/lib/translations";
import { Lightbulb, Users, HeartHandshake, Award } from "lucide-react";
import Reveal from "./Reveal";
import RevealStagger from "./RevealStagger";
import IconTile from "./IconTile";
import { valueIcons } from "@/data/sectionIcons";

const values = [
  {
    title: "Corporate Tax",
    icon: Lightbulb,
  },
  {
    title: "Outsourced Finance",
    icon: Users,
  },
  {
    title: "Cost Control",
    icon: HeartHandshake,
  },
  {
    title: "Business Advisory",
    icon: Award,
  },
];

export default function HomeValues({ locale = "en" }: { locale?: Locale }) {
  const copy = homepageSeo[locale];
  return (
    <section className="py-12 lg:py-16">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent-600">{translate(locale, "Our Approach")}</p>
          <div className="accent-bar mt-4" />
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {copy.approach.heading}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mute sm:text-lg">
            {copy.approach.description}
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="reveal-child corp-card motion-card p-6 shadow-luxe backdrop-blur-sm"
            >
              <IconTile icon={valueIcons[index]} size="md" variant="solid" />
              <h3 className="mt-5 text-lg font-bold text-ink">{translate(locale, value.title)}</h3>
            </div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
