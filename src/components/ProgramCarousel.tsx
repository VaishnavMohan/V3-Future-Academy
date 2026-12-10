"use client";

import { useEffect, useRef, useState } from "react";
import { CarouselSlide } from "@/lib/cms-types";

interface ProgramCarouselProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  slides: CarouselSlide[];
  onSelectProgram: (program: string, subject: string) => void;
}

export function ProgramCarousel({
  eyebrow,
  title,
  subtitle,
  slides,
  onSelectProgram,
}: ProgramCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeIdx = count > 0 ? activeIdx % count : 0;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  const activeSlide = slides[safeIdx];
  const nextSlide = slides[(safeIdx + 1) % count];

  function goNext() {
    setActiveIdx((prev) => (prev + 1) % count);
  }

  function goPrev() {
    setActiveIdx((prev) => (prev - 1 + count) % count);
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  }

  return (
    <section
      id="featured-programs"
      className="bg-surface pt-14 pb-12 lg:pt-20 lg:pb-16 border-b border-outline-variant overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-1.5 text-balance">
              {title}
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            {subtitle}
          </p>
        </div>

        {/* Crisp White & Soft Ice Editorial Spotlight Deck */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl bg-gradient-to-br from-surface-container-low via-pure-white to-tertiary-container/30 text-on-surface border border-outline-variant shadow-xl overflow-hidden"
        >
          {/* Subtle Top Gold & Navy Accent Hairline */}
          <div className="h-1 w-full bg-gradient-to-r from-deep-academy-navy via-classic-gold to-deep-academy-navy" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-5 sm:p-8 lg:p-12">
            {/* Left Editorial Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-5 order-2 lg:order-1 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tertiary-container border border-classic-gold/40 font-mono text-label-sm text-on-tertiary-container tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-classic-gold" />
                  {activeSlide.badge}
                </span>
                <span className="font-mono text-mono-md text-secondary tabular-nums">
                  {String(safeIdx + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <div>
                <h3 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-deep-academy-navy text-balance">
                  {activeSlide.title}
                </h3>
                <p className="font-title text-title-md text-tertiary mt-1.5">
                  {activeSlide.subtitle}
                </p>
              </div>

              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty max-w-xl">
                {activeSlide.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {activeSlide.highlights.map((hl, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-outline-variant font-label text-label-sm text-primary shadow-2xs"
                  >
                    <span
                      className="material-symbols-outlined text-classic-gold text-body-md"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    {hl}
                  </span>
                ))}
              </div>

              {/* Actions & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() =>
                    onSelectProgram(
                      activeSlide.prefillProgram,
                      activeSlide.prefillSubject
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md sm:text-label-lg hover:bg-secondary transition-colors cursor-pointer min-h-[44px] shadow-sm"
                >
                  <span>{activeSlide.ctaText}</span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous program"
                    className="w-11 h-11 rounded-full border border-outline-variant bg-surface text-primary hover:bg-deep-academy-navy hover:text-on-primary hover:border-deep-academy-navy transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next program"
                    className="w-11 h-11 rounded-full border border-outline-variant bg-surface text-primary hover:bg-deep-academy-navy hover:text-on-primary hover:border-deep-academy-navy transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Stacked Card-Deck Visual (5 cols) */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
              <div className="relative w-full max-w-[320px] sm:max-w-[360px] mx-auto">
                {count > 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={`Preview next: ${nextSlide.title}`}
                    className="hidden sm:block absolute inset-0 translate-x-4 translate-y-3 rotate-3 scale-95 rounded-2xl overflow-hidden border border-outline-variant opacity-50 hover:opacity-80 transition-opacity cursor-pointer bg-surface"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={nextSlide.imageUrl}
                      alt={nextSlide.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}

                <div className="relative rounded-2xl overflow-hidden border-2 border-classic-gold/60 shadow-xl bg-pure-white aspect-[4/5] sm:aspect-[4/4.5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeSlide.imageUrl}
                    alt={activeSlide.imageAlt}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Slide Dock */}
          <div className="bg-surface-container-low border-t border-outline-variant px-4 sm:px-8 py-3.5 flex items-center gap-2.5 overflow-x-auto">
            {slides.map((s, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={
                    active
                      ? "flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-deep-academy-navy text-on-primary font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer shrink-0 shadow-2xs"
                      : "flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-surface text-on-surface-variant border border-outline-variant hover:border-primary font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer shrink-0"
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.imageUrl}
                    alt=""
                    className="w-6 h-6 rounded object-cover shrink-0"
                  />
                  <span>{s.title.split(" ").slice(0, 3).join(" ")}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
