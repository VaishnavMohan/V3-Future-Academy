"use client";

import Link from "next/link";
import { useState } from "react";
import { CourseLevel } from "@/lib/cms-types";

interface CoursesFilterClientProps {
  levels: CourseLevel[];
}

export function CoursesFilterClient({ levels }: CoursesFilterClientProps) {
  const [filter, setFilter] = useState("all");

  const visibleLevels =
    filter === "all"
      ? levels
      : levels.filter((lvl) => lvl.filterKey === filter || lvl.id === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by grade level"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={
              filter === "all"
                ? "px-4 py-2 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md cursor-pointer"
                : "px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant font-label text-label-md hover:border-secondary cursor-pointer"
            }
          >
            All Grade Levels
          </button>
          {levels.map((lvl) => {
            const active = filter === lvl.filterKey;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setFilter(lvl.filterKey)}
                className={
                  active
                    ? "px-4 py-2 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md cursor-pointer"
                    : "px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant font-label text-label-md hover:border-secondary cursor-pointer"
                }
              >
                {lvl.title} ({lvl.gradeRange})
              </button>
            );
          })}
        </div>
        <span className="font-body text-body-sm text-on-surface-variant">
          All sessions are 1-to-1 live online
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {visibleLevels.map((lvl) => (
          <article
            key={lvl.id}
            className="rounded-xl border border-outline-variant bg-surface-container-low p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-md text-tertiary">
                  {lvl.gradeRange}
                </span>
                <span
                  className="material-symbols-outlined text-secondary text-headline-sm"
                  aria-hidden="true"
                >
                  {lvl.icon || "menu_book"}
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-primary">
                {lvl.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {lvl.description}
              </p>
              <ul className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                {lvl.subjects.map((sub, idx) => (
                  <li
                    key={idx}
                    className="font-body text-body-sm text-on-surface"
                  >
                    • <span className="font-semibold">{sub.title}</span>
                    {sub.detail ? ` — ${sub.detail}` : ""}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors"
            >
              {lvl.ctaText}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
