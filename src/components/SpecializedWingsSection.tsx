"use client";

import { EarlyYearsSection } from "@/lib/cms-types";

interface SpecializedWingsSectionProps {
  section: EarlyYearsSection;
  whatsappNumber: string;
}

function renderSectionTitle(title: string) {
  const marker = " for ";
  const idx = title.toLowerCase().indexOf(marker);
  if (idx !== -1) {
    const prefix = title.slice(0, idx + marker.length);
    const highlight = title.slice(idx + marker.length);
    return (
      <>
        {prefix}
        <span className="italic text-classic-gold font-semibold underline decoration-classic-gold/40 decoration-2 underline-offset-8">
          {highlight}
        </span>
      </>
    );
  }
  return title;
}

export function SpecializedWingsSection({
  section,
  whatsappNumber,
}: SpecializedWingsSectionProps) {
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");
  const bloomWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello! I would like to enquire about V3 Bloom (Online KG School) admissions."
  )}`;
  const noorWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello! I would like to enquire about V3 Noor (1-to-1 Quran Classes) admissions."
  )}`;

  const wings = [
    {
      key: "bloom",
      card: section.kgCard,
      waUrl: bloomWaUrl,
      icon: "child_care",
      topBorder: "border-t-4 border-t-classic-gold border-classic-gold/40",
      headerBg: "bg-gradient-to-r from-[#FFF4DC] via-[#FFF9EE] to-pure-white",
      iconWrap: "bg-classic-gold text-charcoal-ink",
      badgeText: "text-tertiary",
      subtitlePill:
        "bg-pure-white text-deep-academy-navy border-classic-gold/40",
      pillarAccent: "border-l-4 border-l-classic-gold",
      ctaClass:
        "bg-classic-gold text-charcoal-ink hover:bg-tertiary-container",
    },
    {
      key: "noor",
      card: section.noorCard,
      waUrl: noorWaUrl,
      icon: "menu_book",
      topBorder:
        "border-t-4 border-t-deep-academy-navy border-outline-variant",
      headerBg: "bg-gradient-to-r from-[#EBF2FA] via-[#F5F9FE] to-pure-white",
      iconWrap: "bg-deep-academy-navy text-pure-white",
      badgeText: "text-deep-academy-navy",
      subtitlePill:
        "bg-pure-white text-deep-academy-navy border-mist-blue/50",
      pillarAccent: "border-l-4 border-l-deep-academy-navy",
      ctaClass:
        "bg-deep-academy-navy text-on-primary hover:bg-secondary",
    },
  ];

  return (
    <section
      id="specialized-wings"
      className="bg-surface-container-low py-14 lg:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tertiary-container/80 border border-classic-gold/40 font-label text-label-md text-on-tertiary-container uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-title-md text-classic-gold"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>{section.eyebrow}</span>
            </span>
            <h2 className="font-display text-[30px] leading-[1.22] sm:text-[38px] lg:text-[42px] font-bold text-deep-academy-navy mt-4 text-balance">
              {renderSectionTitle(section.title)}
            </h2>
          </div>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-md text-pretty leading-relaxed">
            {section.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {wings.map((wing) => (
            <article
              key={wing.key}
              className={`rounded-2xl border ${wing.topBorder} bg-surface shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between`}
            >
              <div>
                {/* Elevated Wing Header */}
                <div
                  className={`${wing.headerBg} px-6 py-5 border-b border-outline-variant/70 flex flex-wrap items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl ${wing.iconWrap} flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <span
                        className="material-symbols-outlined text-title-lg"
                        aria-hidden="true"
                      >
                        {wing.icon}
                      </span>
                    </span>
                    <span
                      className={`font-display text-[20px] sm:text-[22px] font-bold tracking-tight ${wing.badgeText}`}
                    >
                      {wing.card.badge}
                    </span>
                  </div>
                  <span
                    className={`px-3.5 py-1 rounded-full font-label text-label-sm border shadow-2xs ${wing.subtitlePill}`}
                  >
                    {wing.card.subtitle}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-5 rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] sm:aspect-[4/5] bg-surface-container-low">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={wing.card.imageUrl}
                        alt={wing.card.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 flex flex-col gap-3">
                      <h3 className="font-display text-[22px] sm:text-[24px] leading-[1.28] font-bold text-deep-academy-navy text-balance">
                        {wing.card.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
                        {wing.card.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant w-fit mt-1">
                        <span
                          className="material-symbols-outlined text-title-md text-classic-gold"
                          aria-hidden="true"
                        >
                          schedule
                        </span>
                        <span className="font-label text-label-sm text-primary">
                          {wing.card.sessionFormat}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Pillars */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {wing.card.pillars.map((p, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-lg bg-surface-container-low border border-outline-variant ${wing.pillarAccent}`}
                      >
                        <p className="font-title text-body-md font-semibold text-deep-academy-navy">
                          {p.title}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
                          {p.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Footer */}
              <div className="px-6 sm:px-8 pb-6 pt-2">
                <a
                  href={wing.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-label text-label-lg transition-colors min-h-[44px] ${wing.ctaClass}`}
                >
                  <span>{wing.card.ctaText}</span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
