"use client";

import { useEffect, useRef, useState } from "react";
import { TestimonialItem } from "@/lib/cms-types";

interface TestimonialCarouselProps {
  testimonials: TestimonialItem[];
  imageUrl: string;
  imageAlt: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || "")
    .join("");
}

export function TestimonialCarousel({
  testimonials,
  imageUrl,
  imageAlt,
}: TestimonialCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = testimonials.length;
  const safeIdx = count > 0 ? activeIdx % count : 0;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  const active = testimonials[safeIdx];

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
      id="stories"
      className="bg-surface text-on-surface py-16 lg:py-24 border-b border-outline-variant overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
              Trusted by Families Worldwide
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-academy-navy mt-1.5 text-balance">
              What Parents &amp; Learners Say
            </h2>
          </div>

          {count > 1 && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-mono-md text-secondary tabular-nums">
                {String(safeIdx + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-deep-academy-navy hover:text-on-primary hover:border-deep-academy-navy transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-deep-academy-navy hover:text-on-primary hover:border-deep-academy-navy transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Carousel Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-2xl bg-gradient-to-br from-surface-container-low via-pure-white to-tertiary-container/30 border border-outline-variant shadow-lg overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-8 lg:p-10">
            {/* Left Image Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-outline-variant shadow-sm bg-pure-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-pure-white/95 backdrop-blur-xs rounded-lg border border-outline-variant px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-1 text-classic-gold">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <span
                        key={s}
                        className="material-symbols-outlined text-body-md"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label text-label-sm text-primary">
                    Verified Parent Reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Right Animated Testimonial Slide */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 min-w-0">
              <div
                key={active.id || safeIdx}
                className="flex flex-col gap-5 animate-[fadeIn_350ms_ease-out]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-display text-[48px] leading-none text-classic-gold select-none"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm border border-classic-gold/30">
                    {active.pillLabel}
                  </span>
                </div>

                <blockquote className="font-headline text-headline-sm sm:text-headline-md text-deep-academy-navy text-pretty leading-relaxed">
                  {active.quote}
                </blockquote>

                <div className="flex items-center gap-3.5 pt-2">
                  <div className="w-11 h-11 rounded-full bg-deep-academy-navy text-tertiary-container font-label text-label-md flex items-center justify-center shrink-0">
                    {getInitials(active.author)}
                  </div>
                  <div>
                    <p className="font-title text-title-md text-primary">
                      {active.author}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {active.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dots + Switcher Pills */}
              {count > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Switch parent and student stories"
                  >
                    {testimonials.map((t, idx) => {
                      const isCurrent = idx === safeIdx;
                      return (
                        <button
                          key={t.id || idx}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={
                            isCurrent
                              ? "px-3.5 py-1.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-sm transition-colors cursor-pointer"
                              : "px-3.5 py-1.5 rounded-full bg-surface text-on-surface-variant border border-outline-variant font-label text-label-sm hover:border-primary transition-colors cursor-pointer"
                          }
                        >
                          {t.pillLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Dot Indicators */}
                  <div className="flex items-center gap-1.5">
                    {testimonials.map((t, idx) => (
                      <button
                        key={t.id || idx}
                        type="button"
                        aria-label={`Show testimonial ${idx + 1}`}
                        onClick={() => setActiveIdx(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === safeIdx
                            ? "w-6 bg-classic-gold"
                            : "w-2 bg-outline-variant hover:bg-secondary"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
