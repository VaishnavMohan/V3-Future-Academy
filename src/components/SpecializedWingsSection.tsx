"use client";

import { EarlyYearsSection } from "@/lib/cms-types";

interface SpecializedWingsSectionProps {
  section: EarlyYearsSection;
  onSelectProgram: (program: string, subject: string) => void;
}

export function SpecializedWingsSection({
  section,
  onSelectProgram,
}: SpecializedWingsSectionProps) {
  return (
    <section
      id="specialized-wings"
      className="bg-surface-container-low py-14 lg:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {section.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
              {section.title}
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            {section.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* V3 Bloom — Online KG School Card */}
          <article className="rounded-2xl border border-classic-gold/40 bg-surface shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-tertiary-container/70 px-6 py-4 border-b border-classic-gold/30 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-mono-md text-tertiary">
                  {section.kgCard.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-surface text-primary font-label text-label-sm border border-outline-variant">
                  {section.kgCard.subtitle}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 rounded-xl overflow-hidden border border-outline-variant aspect-[4/5] bg-surface-container-low">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={section.kgCard.imageUrl}
                      alt={section.kgCard.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col gap-2.5">
                    <h3 className="font-headline text-headline-md text-primary text-balance">
                      {section.kgCard.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {section.kgCard.description}
                    </p>
                    <p className="font-mono text-label-sm text-secondary pt-1">
                      {section.kgCard.sessionFormat}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {section.kgCard.pillars.map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-surface-container-low border border-outline-variant"
                    >
                      <p className="font-title text-body-md font-semibold text-primary">
                        {p.title}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                        {p.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 pt-2">
              <button
                type="button"
                onClick={() =>
                  onSelectProgram(
                    "V3 Bloom (Online KG School)",
                    "Phonics, Numeracy & Early Years"
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg hover:bg-tertiary-container transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{section.kgCard.ctaText}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </article>

          {/* V3 Noor — 1-to-1 Quran Classes Card */}
          <article className="rounded-2xl border border-mist-blue/40 bg-deep-academy-navy text-on-primary shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-charcoal-ink/80 px-6 py-4 border-b border-mist-blue/25 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-mono-md text-tertiary-container">
                  {section.noorCard.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-deep-academy-navy text-primary-container font-label text-label-sm border border-mist-blue/30">
                  {section.noorCard.subtitle}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 rounded-xl overflow-hidden border border-mist-blue/30 aspect-[4/5] bg-pure-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={section.noorCard.imageUrl}
                      alt={section.noorCard.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col gap-2.5">
                    <h3 className="font-headline text-headline-md text-on-primary text-balance">
                      {section.noorCard.title}
                    </h3>
                    <p className="font-body text-body-md text-primary-container text-pretty">
                      {section.noorCard.description}
                    </p>
                    <p className="font-mono text-label-sm text-tertiary-container pt-1">
                      {section.noorCard.sessionFormat}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {section.noorCard.pillars.map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-charcoal-ink/50 border border-mist-blue/25"
                    >
                      <p className="font-title text-body-md font-semibold text-tertiary-container">
                        {p.title}
                      </p>
                      <p className="font-body text-body-sm text-primary-container mt-0.5">
                        {p.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 pt-2">
              <button
                type="button"
                onClick={() =>
                  onSelectProgram(
                    "V3 Noor (Quran Classes)",
                    "Tajweed, Recitation & Memorisation"
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg hover:bg-tertiary-container transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{section.noorCard.ctaText}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
