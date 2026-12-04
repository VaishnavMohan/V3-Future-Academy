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

        {/* Unique Editorial Spotlight Deck */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl bg-charcoal-ink text-on-primary border border-mist-blue/25 shadow-2xl overflow-hidden"
        >
          {/* Subtle Top Gold Hairline */}
          <div className="h-1 w-full bg-gradient-to-r from-deep-academy-navy via-classic-gold to-deep-academy-navy" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-5 sm:p-8 lg:p-12">
            {/* Left Editorial Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-5 order-2 lg:order-1">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-deep-academy-navy border border-classic-gold/50 font-mono text-label-sm text-tertiary-container tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-classic-gold" />
                  {activeSlide.badge}
                </span>
                <span className="font-mono text-mono-md text-mist-blue tabular-nums">
                  {String(safeIdx + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>

              <div>
                <h3 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-primary text-balance">
                  {activeSlide.title}
                </h3>
                <p className="font-title text-title-md text-tertiary-container mt-1.5">
                  {activeSlide.subtitle}
                </p>
              </div>

              <p className="font-body text-body-md sm:text-body-lg text-primary-container text-pretty max-w-xl">
                {activeSlide.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {activeSlide.highlights.map((hl, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-deep-academy-navy/90 border border-mist-blue/25 font-label text-label-sm text-on-primary"
                  >
                    <span
                      className="material-symbols-outlined text-tertiary-container text-body-md"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    {hl}
                  </span>
                ))}
              </div>

              {/* Actions & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-mist-blue/20">
                <button
                  type="button"
                  onClick={() =>
                    onSelectProgram(
                      activeSlide.prefillProgram,
                      activeSlide.prefillSubject
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg hover:bg-tertiary-container transition-colors cursor-pointer min-h-[44px]"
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
                    className="w-11 h-11 rounded-full border border-mist-blue/40 bg-deep-academy-navy/60 text-on-primary hover:bg-classic-gold hover:text-charcoal-ink hover:border-classic-gold transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next program"
                    className="w-11 h-11 rounded-full border border-mist-blue/40 bg-deep-academy-navy/60 text-on-primary hover:bg-classic-gold hover:text-charcoal-ink hover:border-classic-gold transition-colors flex items-center justify-center cursor-pointer"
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
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] mx-auto">
                {/* Peeking Next Card Behind */}
                {count > 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={`Preview next: ${nextSlide.title}`}
                    className="hidden sm:block absolute inset-0 translate-x-4 translate-y-3 rotate-3 scale-95 rounded-2xl overflow-hidden border border-mist-blue/30 opacity-45 hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={nextSlide.imageUrl}
                      alt={nextSlide.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )}

                {/* Active Poster Card */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-classic-gold/70 shadow-2xl bg-pure-white aspect-[4/5] sm:aspect-[4/4.6]">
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
          <div className="bg-deep-academy-navy/80 border-t border-mist-blue/20 px-4 sm:px-8 py-3.5 flex items-center gap-2.5 overflow-x-auto">
            {slides.map((s, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={
                    active
                      ? "flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-classic-gold text-charcoal-ink font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer shrink-0"
                      : "flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-charcoal-ink/60 text-primary-container border border-mist-blue/20 hover:border-classic-gold/50 font-label text-label-sm whitespace-nowrap transition-colors cursor-pointer shrink-0"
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
