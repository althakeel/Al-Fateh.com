import type { Locale } from "@/lib/i18n";
import { homepageSeo } from "@/data/homepage-seo";
import { Plus } from "lucide-react";

export default function HomeFaq({ locale }: { locale: Locale }) {
  const copy = homepageSeo[locale];

  return (
    <section
      id="homepage-faq"
      data-faq-layout="two-column-v2"
      className="bg-[#F7F7F5] py-16 lg:py-24"
      aria-labelledby="homepage-faq-heading"
    >
      <div className="container-x">
        <div className="mb-10 lg:mb-12">
          <h2
            id="homepage-faq-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {copy.faqHeading}
          </h2>

          <div className="accent-bar mt-4" />
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
          {copy.faq.map(({ question, answer }) => (
            <details
              key={question}
              name="homepage-faq"
              className="group overflow-hidden rounded-xl border border-[#E5E3DC] bg-white transition-all duration-300 hover:border-[#B99A48] open:border-[#B99A48] open:shadow-lg"
            >
              <summary className="flex min-h-[100px] cursor-pointer list-none items-center px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B99A48] sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="flex w-full items-center justify-between gap-5 text-start text-[15px] font-semibold leading-relaxed text-ink sm:text-base">
                  <span>{question}</span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F0E3] text-[#A88939] transition-colors duration-300 group-open:bg-[#B99A48] group-open:text-white">
                    <Plus
                      aria-hidden="true"
                      className="h-5 w-5 motion-safe:transition-transform group-open:rotate-45"
                    />
                  </span>
                </h3>
              </summary>

              <div className="px-5 pb-6 sm:px-6">
                <div className="mb-4 border-t border-[#E5E3DC]" />

                <p className="text-[15px] leading-[1.85] text-mute">
                  {answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}