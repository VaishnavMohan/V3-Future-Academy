"use client";

import { useState } from "react";
import { CMSData } from "@/lib/cms-types";
import { DemoBookingForm } from "./DemoBookingForm";
import { ProgramCarousel } from "./ProgramCarousel";
import { SpecializedWingsSection } from "./SpecializedWingsSection";

interface HomeInteractiveClientProps {
  cms: CMSData;
}

export function HomeInteractiveClient({ cms }: HomeInteractiveClientProps) {
  const { homePage, coursesPage, contactPage, testimonials, siteSettings } = cms;

  // Quick Matcher state
  const [qmGrade, setQmGrade] = useState("High School (Grades 6-10)");
  const [qmSubject, setQmSubject] = useState("Mathematics");
  const [prefillGrade, setPrefillGrade] = useState("");
  const [prefillSubject, setPrefillSubject] = useState("");

  // 3-part Google Meet Demo Agenda
  const [agendaIdx, setAgendaIdx] = useState(0);
  const currentAgenda =
    homePage.liveClassroom.agendaItems[agendaIdx] ||
    homePage.liveClassroom.agendaItems[0];

  // Vertical Syllabus Explorer Tabs
  const [activeLevelIdx, setActiveLevelIdx] = useState(0);

  // Interactive Parent & Student Stories
  const [storyIdx, setStoryIdx] = useState(0);
  const currentStory = testimonials[storyIdx] || testimonials[0];

  function handleQuickMatch(e: React.FormEvent) {
    e.preventDefault();
    setPrefillGrade(qmGrade);
    setPrefillSubject(qmSubject);
    const el = document.getElementById("demo-enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function handleSelectProgram(program: string, subject: string) {
    if (!program) {
      const cleanWa = siteSettings.whatsappNumber.replace(/[^0-9]/g, "");
      window.open(
        `https://wa.me/${cleanWa}?text=${encodeURIComponent(
          `Hello! I would like to enquire about ${subject}.`
        )}`,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }
    setPrefillGrade(program);
    setPrefillSubject(subject);
    const el = document.getElementById("demo-enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const strokeDashoffset = Math.round(
    201 * (1 - Math.min(100, Math.max(0, homePage.liveClassroom.masteryPercent)) / 100)
  );

  return (
    <main id="top" className="flex-1 overflow-x-hidden">
      {/* 1. Luminous White & Soft Ice Editorial Hero */}
      <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface pt-7 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 relative border-b border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tertiary-container border border-classic-gold/40 w-fit max-w-full">
                <span
                  className="material-symbols-outlined text-tertiary text-body-md sm:text-title-md shrink-0"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-label text-[11px] sm:text-label-md text-on-tertiary-container truncate">
                  {homePage.hero.badgeText}
                </span>
              </div>

              <h1 className="font-display text-[30px] leading-[38px] sm:text-display-lg-mobile lg:text-display-lg text-deep-academy-navy text-balance">
                {homePage.hero.headlinePrefix}{" "}
                <em className="italic text-tertiary font-normal">
                  {homePage.hero.headlineHighlight}
                </em>{" "}
                {homePage.hero.headlineSuffix}
              </h1>

              {/* Mobile-First Visual Preview */}
              <div className="lg:hidden rounded-xl overflow-hidden border border-outline-variant shadow-md bg-pure-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homePage.hero.heroImageUrl}
                  alt={homePage.hero.heroImageAlt}
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>

              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                {homePage.hero.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="#demo-enquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md sm:text-label-lg transition-colors duration-150 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[46px] shadow-sm"
                >
                  <span>{homePage.hero.primaryCtaText}</span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#featured-programs"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-outline-variant text-primary bg-surface font-label text-label-md sm:text-label-lg transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[46px]"
                >
                  <span>{homePage.hero.secondaryCtaText}</span>
                </a>
              </div>

              {/* Editorial Proof Strip */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 sm:pt-6 mt-1 border-t border-outline-variant">
                {homePage.hero.stats.map((stat, idx) => (
                  <div key={idx} className="min-w-0">
                    <p className="font-headline text-title-md sm:text-headline-md text-deep-academy-navy tabular-nums truncate">
                      {stat.value}
                    </p>
                    <p className="font-body text-[11px] sm:text-body-sm text-on-surface-variant leading-tight mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Layered Editorial Frame (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-outline-variant shadow-xl bg-pure-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homePage.hero.heroImageUrl}
                  alt={homePage.hero.heroImageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Floating Google Meet Session Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-surface text-on-surface rounded-xl border border-outline-variant p-4 shadow-lg flex items-center gap-4 max-w-sm">
                <div className="w-11 h-11 rounded-md bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-headline-sm"
                    aria-hidden="true"
                  >
                    video_call
                  </span>
                </div>
                <div>
                  <p className="font-title text-title-md text-primary">
                    {homePage.hero.floatingCardTitle}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {homePage.hero.floatingCardSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Quick Demo Matcher Strip */}
      <section aria-label="Quick tutor matcher" className="bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 relative z-20">
          <div className="bg-surface rounded-xl border border-outline-variant shadow-lg p-5 sm:p-6">
            <form
              onSubmit={handleQuickMatch}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
            >
              <div className="md:col-span-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary">
                    1. Select Grade Level
                  </span>
                  <select
                    value={qmGrade}
                    onChange={(e) => setQmGrade(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    <option value="Kindergarten (KG)">Kindergarten (KG)</option>
                    <option value="Grade 3">Primary (Grades 1–5)</option>
                    <option value="Grade 8">High School (Grades 6–10)</option>
                    <option value="Grade 11">
                      Higher Secondary (Grades 11–12)
                    </option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary">
                    2. Primary Subject Focus
                  </span>
                  <select
                    value={qmSubject}
                    onChange={(e) => setQmSubject(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics & Chemistry">
                      Science / Physics &amp; Chemistry
                    </option>
                    <option value="English & Languages">
                      English &amp; Comprehension
                    </option>
                    <option value="Accountancy & Economics">
                      Accountancy &amp; Economics
                    </option>
                  </select>
                </label>
              </div>
              <div className="md:col-span-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span>Match My Child&apos;s Tutor</span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_downward
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Programs Stacked-Deck Carousel */}
      <ProgramCarousel
        eyebrow={homePage.carouselSection.eyebrow}
        title={homePage.carouselSection.title}
        subtitle={homePage.carouselSection.subtitle}
        slides={homePage.carouselSection.slides}
        onSelectProgram={handleSelectProgram}
      />

      {/* Dedicated Online KG School (V3 Bloom) & Quran Academy (V3 Noor) Wings */}
      <SpecializedWingsSection
        section={homePage.earlyYearsSection}
        whatsappNumber={siteSettings.whatsappNumber}
      />

      {/* SIGNATURE ELEMENT: 1-to-1 Google Meet Demo Experience & V3 Victory Compass */}
      <section
        id="live-classroom"
        className="bg-surface pt-16 pb-8 lg:pt-24 lg:pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {homePage.liveClassroom.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
                {homePage.liveClassroom.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              {homePage.liveClassroom.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Google Meet 1-to-1 Demo Walkthrough Card (Crisp White & Soft Ice) */}
            <div className="lg:col-span-7 rounded-xl bg-surface text-on-surface border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-classic-gold text-title-lg"
                    aria-hidden="true"
                  >
                    video_call
                  </span>
                  <span className="font-title text-title-md text-primary">
                    Google Meet · 1-to-1 Trial Session
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-mono text-mono-md border border-classic-gold/40">
                  {homePage.liveClassroom.badgeText}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  role="group"
                  aria-label="Google Meet demo agenda"
                >
                  {homePage.liveClassroom.agendaItems.map((item, idx) => {
                    const active = idx === agendaIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAgendaIdx(idx)}
                        className={
                          active
                            ? "text-left p-4 rounded-lg bg-deep-academy-navy text-on-primary transition-colors cursor-pointer shadow-xs"
                            : "text-left p-4 rounded-lg bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary transition-colors cursor-pointer"
                        }
                      >
                        <span
                          className={`font-mono text-mono-md block ${
                            active ? "text-tertiary-container" : "text-tertiary"
                          }`}
                        >
                          {item.time}
                        </span>
                        <span className="font-title text-title-md block mt-1">
                          {item.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {currentAgenda && (
                  <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
                    <span className="font-mono text-mono-md text-tertiary">
                      {currentAgenda.tag}
                    </span>
                    <h3 className="font-headline text-headline-md text-primary">
                      {currentAgenda.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {currentAgenda.body}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-outline-variant">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-classic-gold text-title-md"
                      aria-hidden="true"
                    >
                      screen_share
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Live Screen Sharing
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-classic-gold text-title-md"
                      aria-hidden="true"
                    >
                      forum
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Instant Doubt Clearing
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="material-symbols-outlined text-classic-gold text-title-md"
                      aria-hidden="true"
                    >
                      link
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Link Sent on WhatsApp
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: V3 Victory Compass & Parent Mastery Ring */}
            <div className="lg:col-span-5 rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-outline-variant">
                  <div>
                    <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                      {homePage.liveClassroom.compassEyebrow}
                    </span>
                    <h3 className="font-title text-title-lg text-primary mt-0.5">
                      {homePage.liveClassroom.compassTitle}
                    </h3>
                  </div>
                  <span
                    className="material-symbols-outlined text-classic-gold text-headline-sm"
                    aria-hidden="true"
                  >
                    insights
                  </span>
                </div>

                <div className="flex items-center gap-5 bg-surface rounded-lg border border-outline-variant p-4">
                  <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 80 80"
                      className="w-20 h-20 -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        fill="none"
                        stroke="#DFE2EC"
                        strokeWidth="7"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        fill="none"
                        stroke="#1E466E"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray="201"
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <span className="absolute font-mono text-title-md text-primary tabular-nums">
                      {homePage.liveClassroom.masteryPercent}%
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-primary">
                      {homePage.liveClassroom.masteryTitle}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {homePage.liveClassroom.masterySubtitle}
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary-container font-label text-label-sm">
                        Clarity
                      </span>
                      <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label text-label-sm">
                        Exam Readiness
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-surface border border-outline-variant p-4 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-primary">
                    {homePage.liveClassroom.postDemoTitle}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {homePage.liveClassroom.postDemoBody}
                  </p>
                </div>
              </div>

              <a
                href="#demo-enquiry"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg transition-colors duration-150 hover:bg-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-classic-gold"
              >
                <span>{homePage.liveClassroom.ctaText}</span>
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
      </section>

      {/* 2. Asymmetric Bento Showcase — The V3 Difference */}
      <section
        id="difference"
        className="bg-surface py-16 lg:py-24 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {homePage.difference.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
                {homePage.difference.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              {homePage.difference.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Tall Left Bento Card */}
            <article className="lg:col-span-5 lg:row-span-2 rounded-xl border border-outline-variant bg-surface-container-low overflow-hidden flex flex-col justify-between">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homePage.difference.tallCardImageUrl}
                  alt={homePage.difference.tallCardImageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-6 sm:p-8 flex flex-col gap-3">
                  <span className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-md w-fit">
                    {homePage.difference.tallCardBadge}
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">
                    {homePage.difference.tallCardTitle}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {homePage.difference.tallCardBody}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-secondary">
                  {homePage.difference.tallCardFooter}
                </span>
                <a
                  href="#demo-enquiry"
                  className="font-label text-label-lg text-primary hover:text-secondary"
                >
                  {homePage.difference.tallCardLinkText}
                </a>
              </div>
            </article>

            {/* Wide Top-Right Bento Card (Crisp White & Soft Ice) */}
            <article className="lg:col-span-7 rounded-xl border border-outline-variant bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex flex-col gap-2 max-w-lg">
                  <span className="font-mono text-mono-md text-tertiary">
                    {homePage.difference.wideCardTag}
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">
                    {homePage.difference.wideCardTitle}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {homePage.difference.wideCardBody}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary-container border border-outline-variant flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-primary text-headline-sm"
                    aria-hidden="true"
                  >
                    person_raised_hand
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-outline-variant">
                {homePage.difference.wideCardFeatures.map((feat, idx) => (
                  <div key={idx} className="rounded-md bg-surface-container-low border border-outline-variant/60 p-3">
                    <p className="font-label text-label-md text-primary">
                      {feat.title}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      {feat.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Bottom-Right Card A */}
            <article className="lg:col-span-4 rounded-xl border border-outline-variant bg-surface p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary mt-1">
                  {homePage.difference.timingCardTitle}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {homePage.difference.timingCardBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {homePage.difference.timingSlots.map((slot, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-surface-container-low border border-outline-variant font-mono text-mono-md text-primary"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </article>

            {/* Bottom-Right Card B */}
            <article className="lg:col-span-3 rounded-xl border border-outline-variant bg-tertiary-container/50 p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-md bg-classic-gold text-charcoal-ink flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    assignment_turned_in
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary mt-1">
                  {homePage.difference.examCardTitle}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {homePage.difference.examCardBody}
                </p>
              </div>
              <span className="font-label text-label-md text-tertiary">
                {homePage.difference.examCardFooter}
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Interactive Master-Detail Syllabus Explorer */}
      <section
        id="syllabus-explorer"
        className="bg-surface-container-low py-16 lg:py-24 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {coursesPage.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
              Explore Curriculum by Grade Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div
              role="tablist"
              aria-label="Academic levels"
              aria-orientation="vertical"
              className="lg:col-span-4 flex flex-col gap-3"
            >
              {coursesPage.levels.map((level, idx) => {
                const active = idx === activeLevelIdx;
                return (
                  <button
                    key={level.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLevelIdx(idx)}
                    className={
                      active
                        ? "text-left p-5 rounded-xl border border-primary bg-primary text-on-primary transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer"
                        : "text-left p-5 rounded-xl border border-outline-variant bg-surface text-on-surface hover:border-secondary transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer"
                    }
                  >
                    <div>
                      <p className="font-title text-title-lg">{level.title}</p>
                      <p
                        className={`font-body text-body-sm mt-0.5 ${
                          active ? "opacity-90" : "text-on-surface-variant"
                        }`}
                      >
                        {level.shortSubtitle}
                      </p>
                    </div>
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        active ? "" : "text-secondary"
                      }`}
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </button>
                );
              })}
            </div>

            {coursesPage.levels[activeLevelIdx] && (
              <div className="lg:col-span-8 bg-surface rounded-xl border border-outline-variant p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-outline-variant">
                    <div>
                      <h3 className="font-headline text-headline-md text-primary">
                        {coursesPage.levels[activeLevelIdx].title} (
                        {coursesPage.levels[activeLevelIdx].gradeRange})
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant mt-1">
                        {coursesPage.levels[activeLevelIdx].description}
                      </p>
                    </div>
                    <a
                      href="#demo-enquiry"
                      className="px-4 py-2 rounded bg-tertiary-container text-on-tertiary-container font-label text-label-lg hover:bg-classic-gold transition-colors"
                    >
                      {coursesPage.levels[activeLevelIdx].ctaText}
                    </a>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {coursesPage.levels[activeLevelIdx].subjects.map(
                      (subj, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-4 rounded-lg bg-surface-container-low border border-outline-variant"
                        >
                          <p className="font-title text-title-md text-primary">
                            {subj.title}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant mt-1">
                            {subj.detail}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Architectural Horizontal Onboarding Track */}
      <section
        id="how-it-works"
        className="bg-surface py-16 lg:py-24 border-b border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {homePage.howItWorks.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
              {homePage.howItWorks.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {homePage.howItWorks.steps.map((step, idx) => {
              const isLast = idx === homePage.howItWorks.steps.length - 1;
              return (
                <div
                  key={idx}
                  className={
                    isLast
                      ? "p-6 rounded-xl bg-tertiary-container/60 border border-classic-gold/40 flex flex-col gap-3"
                      : "p-6 rounded-xl bg-surface-container-low border border-outline-variant flex flex-col gap-3"
                  }
                >
                  <div
                    className={
                      isLast
                        ? "w-9 h-9 rounded-full bg-classic-gold text-charcoal-ink font-mono text-mono-md flex items-center justify-center"
                        : "w-9 h-9 rounded-full bg-deep-academy-navy text-on-primary font-mono text-mono-md flex items-center justify-center"
                    }
                  >
                    {step.num}
                  </div>
                  <h3 className="font-title text-title-lg text-primary">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {step.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Magazine-Style Interactive Parent & Student Stories (White & Soft Ice) */}
      <section id="stories" className="bg-surface text-on-surface py-16 lg:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homePage.storiesSection.imageUrl}
                  alt={homePage.storiesSection.imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div
                className="flex items-center gap-1 text-classic-gold"
                aria-label="5 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((star) => (
                  <span
                    key={star}
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>

              {currentStory && (
                <>
                  <blockquote className="font-headline text-headline-md text-deep-academy-navy text-pretty leading-relaxed">
                    {currentStory.quote}
                  </blockquote>
                  <div>
                    <p className="font-title text-title-md text-primary">
                      {currentStory.author}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {currentStory.role}
                    </p>
                  </div>
                </>
              )}

              <div
                className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant"
                role="group"
                aria-label="Switch parent and student stories"
              >
                {testimonials.map((t, idx) => {
                  const active = idx === storyIdx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setStoryIdx(idx)}
                      className={
                        active
                          ? "px-4 py-2 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md transition-colors cursor-pointer"
                          : "px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant font-label text-label-md hover:border-primary transition-colors cursor-pointer"
                      }
                    >
                      {t.pillLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Split Concierge Demo Booking Section */}
      <section
        id="demo-enquiry"
        className="bg-surface-container-low py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl bg-surface border border-outline-variant p-8 flex flex-col justify-between gap-8 shadow-xs">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
                  {homePage.demoSection.eyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-academy-navy text-balance">
                  {homePage.demoSection.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {homePage.demoSection.subtitle}
                </p>

                <ul className="flex flex-col gap-3 pt-2">
                  {homePage.demoSection.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span
                        className="material-symbols-outlined text-classic-gold text-title-lg"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-md text-on-surface">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-outline-variant flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {siteSettings.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {siteSettings.email}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {siteSettings.operatingHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-surface border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col justify-center">
              <DemoBookingForm
                key={`${prefillGrade}-${prefillSubject}`}
                sourcePage="Home"
                submitLabel={contactPage.formSubmitText}
                successMessage={contactPage.formSuccessText}
                noteText={contactPage.formNoteText}
                gradeOptions={contactPage.gradeOptions}
                curriculumOptions={contactPage.curriculumOptions}
                subjectOptions={contactPage.subjectOptions}
                prefillGrade={prefillGrade}
                prefillSubject={prefillSubject}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
