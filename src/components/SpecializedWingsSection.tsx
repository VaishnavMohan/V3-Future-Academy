"use client";

import { useState } from "react";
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
        {prefix}
        <span className="italic font-semibold text-classic-gold underline decoration-classic-gold/45 decoration-2 underline-offset-8">
          {highlight}
        </span>
      </>
    );
  }
  return title;
}

function splitWingBadge(badge: string): { brand: string; category: string } {
  const parts = badge.split("·").map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return {
      category: parts[0],
      brand: parts.slice(1).join(" · "),
    };
  }
  return {
    brand: badge,
    category: "",
  };
}

export function SpecializedWingsSection({
  section,
  whatsappNumber,
}: SpecializedWingsSectionProps) {
  const [activeWing, setActiveWing] = useState<"bloom" | "noor">("bloom");

  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");
  const bloomWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello! I would like to enquire about V3 Bloom (Online KG School) admissions."
  )}`;
  const noorWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello! I would like to enquire about V3 Noor (1-to-1 Quran Classes) admissions."
  )}`;

  function jumpToWing(key: "bloom" | "noor") {
    setActiveWing(key);
    const el = document.getElementById(`wing-card-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const wings = [
    {
      key: "bloom" as const,
      card: section.kgCard,
      waUrl: bloomWaUrl,
      reverse: false,
      mainIcon: "child_care",
      pillarIcons: ["menu_book", "calculate", "palette", "verified"],
      cardBorder:
        "border-classic-gold/40 hover:border-classic-gold shadow-[0_18px_45px_-20px_rgba(182,145,75,0.35)]",
      activeRing: "ring-2 ring-classic-gold/50",
      brandBadgeClass: "bg-classic-gold text-charcoal-ink",
      categoryTextClass: "text-tertiary",
      chipClass:
        "bg-[#FFF6E5] text-tertiary border-classic-gold/35",
      titleAccentBar: "bg-classic-gold",
      pillarIconWrap: "bg-[#FFF4DC] text-tertiary border border-classic-gold/30",
      ctaClass:
        "bg-classic-gold text-charcoal-ink hover:bg-tertiary-container shadow-sm",
      footerNote: "Tailored 30–35 min playful sessions",
      overlayAccent: "border-l-4 border-l-classic-gold",
    },
    {
      key: "noor" as const,
      card: section.noorCard,
      waUrl: noorWaUrl,
      reverse: true,
      mainIcon: "auto_stories",
      pillarIcons: [
        "translate",
        "record_voice_over",
        "menu_book",
        "person_pin",
      ],
      cardBorder:
        "border-deep-academy-navy/20 hover:border-deep-academy-navy/45 shadow-[0_18px_45px_-20px_rgba(30,70,110,0.22)]",
      activeRing: "ring-2 ring-deep-academy-navy/35",
      brandBadgeClass: "bg-deep-academy-navy text-pure-white",
      categoryTextClass: "text-secondary",
      chipClass:
        "bg-[#EDF3FA] text-deep-academy-navy border-mist-blue/50",
      titleAccentBar: "bg-deep-academy-navy",
      pillarIconWrap:
        "bg-[#EDF3FA] text-deep-academy-navy border border-mist-blue/40",
      ctaClass:
        "bg-deep-academy-navy text-on-primary hover:bg-secondary shadow-sm",
      footerNote: "Dedicated male & female Quran tutors",
      overlayAccent: "border-l-4 border-l-deep-academy-navy",
    },
  ];

  return (
    <section
      id="specialized-wings"
      className="bg-surface-container-low py-16 lg:py-24 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Magazine Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pure-white border border-classic-gold/45 shadow-2xs font-label text-label-md text-tertiary uppercase tracking-wider">
            <span
              className="material-symbols-outlined text-title-md text-classic-gold"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span>{section.eyebrow}</span>
          </span>

          <h2 className="font-display text-[30px] leading-[1.2] sm:text-[40px] lg:text-[46px] font-bold text-deep-academy-navy text-balance">
            {renderHighlightedSectionTitle(section.title)}
          </h2>

          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl text-pretty leading-relaxed">
            {section.subtitle}
          </p>

          {/* Interactive Wing Spotlight Switcher */}
          <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-pure-white border border-outline-variant shadow-sm">
            {wings.map((wing) => {
              const { brand, category } = splitWingBadge(wing.card.badge);
              const isSelected = activeWing === wing.key;
              return (
                <button
                  key={wing.key}
                  type="button"
                  onClick={() => jumpToWing(wing.key)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full font-label text-label-md transition-all cursor-pointer ${
                    isSelected
                      ? wing.key === "bloom"
                        ? "bg-classic-gold text-charcoal-ink shadow-xs"
                        : "bg-deep-academy-navy text-pure-white shadow-xs"
                      : "text-on-surface-variant hover:text-deep-academy-navy"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    {wing.mainIcon}
                  </span>
                  <span className="font-bold">{brand}</span>
                  {category && (
                    <span className="hidden sm:inline opacity-80 font-normal">
                      · {category}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Alternating Architectural Wing Showcases */}
        <div className="flex flex-col gap-8 lg:gap-10">
          {wings.map((wing) => {
            const { brand, category } = splitWingBadge(wing.card.badge);
            const isActive = activeWing === wing.key;

            return (
              <article
                id={`wing-card-${wing.key}`}
                key={wing.key}
                onMouseEnter={() => setActiveWing(wing.key)}
                className={`rounded-3xl bg-pure-white border transition-all duration-300 overflow-hidden ${
                  wing.cardBorder
                } ${isActive ? wing.activeRing : ""}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Editorial Photo Panel */}
                  <div
                    className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[430px] bg-surface-container ${
                      wing.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={wing.card.imageUrl}
                      alt={wing.card.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-ink/60 via-charcoal-ink/10 to-transparent" />

                    {/* Floating Glassmorphic Wing Summary */}
                    <div
                      className={`absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-2xl bg-pure-white/95 backdrop-blur-md p-4 shadow-lg border border-pure-white/80 ${wing.overlayAccent}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-[19px] font-bold text-deep-academy-navy leading-tight">
                            {brand}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                            {wing.card.sessionFormat}
                          </p>
                        </div>
                        <span
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${wing.brandBadgeClass}`}
                        >
                          <span
                            className="material-symbols-outlined text-title-lg"
                            aria-hidden="true"
                          >
                            {wing.mainIcon}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Spacious Content Column */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                      wing.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-col gap-5">
                      {/* Sub-brand Header Strip */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`px-3.5 py-1 rounded-full font-label text-[11px] font-bold uppercase tracking-wider ${wing.brandBadgeClass}`}
                          >
                            {brand}
                          </span>
                          {category && (
                            <span
                              className={`font-label text-label-md font-semibold ${wing.categoryTextClass}`}
                            >
                              {category}
                            </span>
                          )}
                        </div>
                        <span
                          className={`px-3.5 py-1 rounded-full font-label text-label-sm border ${wing.chipClass}`}
                        >
                          {wing.card.subtitle}
                        </span>
                      </div>

                      {/* Main Card Title with Vertical Editorial Rule */}
                      <div className="flex items-stretch gap-3.5">
                        <span
                          aria-hidden="true"
                          className={`w-1.5 rounded-full shrink-0 ${wing.titleAccentBar}`}
                        />
                        <h3 className="font-display text-[24px] sm:text-[30px] lg:text-[32px] leading-[1.2] font-bold text-deep-academy-navy text-balance">
                          {wing.card.title}
                        </h3>
                      </div>

                      <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty leading-relaxed">
                        {wing.card.description}
                      </p>

                      {/* 4 Pillars — Airy Icon Grid (No Boxy Nested Cards) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                        {wing.card.pillars.map((pillar, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3"
                          >
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${wing.pillarIconWrap}`}
                            >
                              <span
                                className="material-symbols-outlined text-title-md"
                                aria-hidden="true"
                              >
                                {wing.pillarIcons[idx % wing.pillarIcons.length]}
                              </span>
                            </span>
                            <div>
                              <p className="font-title text-body-md font-semibold text-deep-academy-navy leading-snug">
                                {pillar.title}
                              </p>
                              <p className="font-body text-body-sm text-on-surface-variant mt-0.5 leading-relaxed">
                                {pillar.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-5 border-t border-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <span
                          className="material-symbols-outlined text-title-md text-classic-gold"
                          aria-hidden="true"
                        >
                          verified
                        </span>
                        <span className="font-body text-body-sm">
                          {wing.footerNote}
                        </span>
                      </div>

                      <a
                        href={wing.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-label text-label-lg transition-all min-h-[48px] shrink-0 ${wing.ctaClass}`}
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
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
