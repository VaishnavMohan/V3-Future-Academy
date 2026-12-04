"use client";

import { useState } from "react";
import { AboutPageContent } from "@/lib/cms-types";

interface AboutPillarsClientProps {
  about: AboutPageContent;
}

export function AboutPillarsClient({ about }: AboutPillarsClientProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = about.pillars[activeIdx] || about.pillars[0];

  return (
    <div className="lg:col-span-6 flex flex-col gap-6">
      <div>
        <span className="font-label text-label-md text-secondary uppercase tracking-wider">
          {about.pillarsEyebrow}
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
          {about.pillarsTitle}
        </h2>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Academy pillars"
      >
        {about.pillars.map((pillar, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={pillar.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={
                active
                  ? "px-5 py-2.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md transition-colors cursor-pointer"
                  : "px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant font-label text-label-md hover:border-secondary transition-colors cursor-pointer"
              }
            >
              {pillar.label}
            </button>
          );
        })}
      </div>

      {activePillar && (
        <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col gap-3">
          <span className="font-mono text-mono-md text-tertiary">
            {activePillar.tag}
          </span>
          <h3 className="font-headline text-headline-md text-primary">
            {activePillar.title}
          </h3>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {activePillar.body}
          </p>
        </div>
      )}
    </div>
  );
}
