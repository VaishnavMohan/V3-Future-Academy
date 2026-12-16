"use client";

import { EarlyYearsSection } from "@/lib/cms-types";

interface SpecializedWingsSectionProps {
  section: EarlyYearsSection;
  whatsappNumber: string;
}

function renderHighlightedSectionTitle(title: string) {
  const marker = " for ";
  const idx = title.toLowerCase().indexOf(marker);
  if (idx !== -1) {
    const prefix = title.slice(0, idx + marker.length);
    const highlight = title.slice(idx + marker.length);
    return (
      <>
        <span>{prefix}</span>
        <span className="inline-block px-3 py-0.5 mt-1 sm:mt-0 rounded-xl bg-gradient-to-r from-[#FFEFD0] via-[#FCE2AE] to-[#FFEFD0] text-deep-academy-navy italic font-bold border border-classic-gold/45 shadow-[0_3px_14px_rgba(182,145,75,0.18)]">
          {highlight}
        </span>
      </>
    );
  }
  return title;
}

function splitWingBadge(badge: string): {
  category: string;
  brandPrefix: string;
  brandAccent: string;
} {
  const parts = badge
    .split("·")
    .map((p) => p.trim())
    .filter(Boolean);
  const rawBrand = parts.length >= 2 ? parts.slice(1).join(" · ") : badge;
  const category = parts.length >= 2 ? parts[0] : "";

  const words = rawBrand.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const titleWord = (w: string) =>
      w.toUpperCase() === "V3"
        ? "V3"
        : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    return {
      category,
      brandPrefix: words.slice(0, -1).map(titleWord).join(" "),
      brandAccent: titleWord(words[words.length - 1]),
    };
  }
  return { category, brandPrefix: "", brandAccent: rawBrand };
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

  const cards = [
    {
      key: "bloom",
      card: section.kgCard,
      waUrl: bloomWaUrl,
      icon: "child_care",
      pillarIcons: ["menu_book", "calculate", "palette", "verified"],
      cardBorder:
        "border-classic-gold/45 hover:border-classic-gold shadow-[0_14px_38px_-18px_rgba(182,145,75,0.35)]",
      topBar:
        "bg-gradient-to-r from-classic-gold via-[#E4C57E] to-classic-gold",
      headerBg:
        "bg-gradient-to-br from-[#FFF5DE] via-[#FFFBF2] to-pure-white border-b border-classic-gold/30",
      medallionClass:
        "bg-classic-gold text-charcoal-ink ring-4 ring-[#FFF0CC]",
      kickerPillClass:
        "bg-gradient-to-r from-classic-gold via-[#D2AC62] to-classic-gold text-charcoal-ink ring-2 ring-[#F5DFAA] shadow-xs",
      accentWordClass: "text-[#9A7228]",
      subtitlePillClass:
        "bg-pure-white text-deep-academy-navy border-classic-gold/45",
      titleHighlightBorder: "border-l-4 border-l-classic-gold pl-3.5",
      pillarCardClass:
        "bg-[#FFFBF4] border-classic-gold/25 hover:border-classic-gold/55",
      pillarIconClass: "bg-[#FFEFD0] text-[#8A631B]",
      ctaClass:
        "bg-classic-gold text-charcoal-ink hover:bg-tertiary-container shadow-sm",
    },
    {
      key: "noor",
      card: section.noorCard,
      waUrl: noorWaUrl,
      icon: "auto_stories",
      pillarIcons: [
        "translate",
        "record_voice_over",
        "menu_book",
        "person_pin",
      ],
      cardBorder:
        "border-mist-blue/60 hover:border-deep-academy-navy/45 shadow-[0_14px_38px_-18px_rgba(30,70,110,0.22)]",
      topBar:
        "bg-gradient-to-r from-deep-academy-navy via-slate-shield-blue to-classic-gold",
      headerBg:
        "bg-gradient-to-br from-[#EAF2FC] via-[#F4F8FE] to-pure-white border-b border-mist-blue/40",
      medallionClass:
        "bg-deep-academy-navy text-tertiary-container ring-4 ring-[#DDE9F7]",
      kickerPillClass:
        "bg-gradient-to-r from-deep-academy-navy via-[#295989] to-deep-academy-navy text-tertiary-container ring-2 ring-mist-blue/40 shadow-xs",
      accentWordClass: "text-classic-gold",
      subtitlePillClass:
        "bg-pure-white text-deep-academy-navy border-mist-blue/50",
      titleHighlightBorder: "border-l-4 border-l-deep-academy-navy pl-3.5",
      pillarCardClass:
        "bg-[#F6F9FD] border-mist-blue/35 hover:border-deep-academy-navy/35",
      pillarIconClass: "bg-[#E2EDF9] text-deep-academy-navy",
      ctaClass:
        "bg-deep-academy-navy text-on-primary hover:bg-secondary shadow-sm",
    },
  ];

  return (
    <section
      id="specialized-wings"
      className="bg-surface-container-low py-14 lg:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlighted Editorial Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-3.5 mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pure-white border border-classic-gold/45 shadow-2xs font-label text-label-md text-tertiary uppercase tracking-wider">
            <span
              className="material-symbols-outlined text-title-md text-classic-gold"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span>{section.eyebrow}</span>
          </span>

          <h2 className="font-display text-[30px] leading-[1.3] sm:text-[38px] lg:text-[42px] font-bold text-deep-academy-navy text-balance">
            {renderHighlightedSectionTitle(section.title)}
          </h2>

          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl text-pretty leading-relaxed">
            {section.subtitle}
          </p>
        </div>

        {/* Side-by-Side 2-Column Flagship Wing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {cards.map((item) => {
            const { category, brandPrefix, brandAccent } = splitWingBadge(
              item.card.badge
            );

            return (
              <article
                key={item.key}
                className={`rounded-2xl border bg-pure-white overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${item.cardBorder}`}
              >
                <div>
                  {/* 4px Accent Ribbon */}
                  <div className={`h-1.5 w-full ${item.topBar}`} />

                  {/* Signature Highlighted Wing Header */}
                  <div
                    className={`px-6 py-5 flex flex-wrap items-center justify-between gap-3 ${item.headerBg}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.medallionClass}`}
                      >
                        <span
                          className="material-symbols-outlined text-headline-sm"
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                      </span>

                      <div className="flex flex-col gap-1.5">
                        {category && (
                          <span
                            className={`w-fit px-3.5 py-1 rounded-lg font-label text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.09em] ${item.kickerPillClass}`}
                          >
                            {category}
                          </span>
                        )}
                        <p className="font-display text-[26px] sm:text-[28px] font-bold leading-none text-deep-academy-navy tracking-tight">
                          {brandPrefix ? `${brandPrefix} ` : ""}
                          <span className={`italic ${item.accentWordClass}`}>
                            {brandAccent}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-sm font-semibold border shadow-2xs ${item.subtitlePillClass}`}
                    >
                      {item.card.subtitle}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col gap-5">
                    {/* 16:9 Full-Bleed Showcase Image with Floating Schedule Pill */}
                    <div className="relative rounded-xl overflow-hidden border border-outline-variant aspect-[16/9] bg-surface-container-low">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.card.imageUrl}
                        alt={item.card.imageAlt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal-ink/70 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pure-white/95 backdrop-blur-sm text-deep-academy-navy font-label text-label-sm font-semibold shadow-sm border border-pure-white">
                          <span
                            className="material-symbols-outlined text-title-md text-classic-gold"
                            aria-hidden="true"
                          >
                            schedule
                          </span>
                          <span>{item.card.sessionFormat}</span>
                        </span>
                      </div>
                    </div>

                    {/* Highlighted Card Headline & Copy */}
                    <div className="flex flex-col gap-2.5">
                      <h3
                        className={`font-display text-[22px] sm:text-[25px] leading-[1.25] font-bold text-deep-academy-navy text-balance ${item.titleHighlightBorder}`}
                      >
                        {item.card.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty leading-relaxed">
                        {item.card.description}
                      </p>
                    </div>

                    {/* Key Learning Pillars */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {item.card.pillars.map((p, idx) => (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-xl border transition-colors flex items-start gap-2.5 ${item.pillarCardClass}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${item.pillarIconClass}`}
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              {item.pillarIcons[idx % item.pillarIcons.length]}
                            </span>
                          </span>
                          <div>
                            <p className="font-title text-body-md font-semibold text-deep-academy-navy leading-snug">
                              {p.title}
                            </p>
                            <p className="font-body text-body-sm text-on-surface-variant mt-0.5 leading-snug">
                              {p.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Footer */}
                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <a
                    href={item.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-label text-label-lg transition-colors min-h-[48px] ${item.ctaClass}`}
                  >
                    <span>{item.card.ctaText}</span>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
