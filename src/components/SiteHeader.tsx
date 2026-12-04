"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SiteSettings } from "@/lib/cms-types";

interface SiteHeaderProps {
  settings: SiteSettings;
  ctaHref?: string;
}

export function SiteHeader({
  settings,
  ctaHref = "/contact",
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/courses", label: "Academic Levels" },
    { href: "/why-choose-us", label: "Why Choose Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Top Academic Utility Strip */}
      <div className="bg-charcoal-ink text-on-primary border-b border-mist-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-center sm:text-left">
          <p className="font-body text-body-sm text-primary-container leading-snug">
            {settings.utilityBannerText}
          </p>
          <Link
            href={ctaHref}
            className="font-label text-label-md text-tertiary-container hover:text-on-primary transition-colors shrink-0"
          >
            {settings.utilityCtaText}
          </Link>
        </div>
      </div>

      {/* Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={settings.logoUrl || "/images/logo.png"}
              alt={`${settings.brandName} crest logo`}
              className="h-12 w-12 object-contain rounded"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-primary tracking-tight leading-none">
                {settings.brandName}
              </span>
              <span className="font-label text-label-sm text-secondary uppercase tracking-widest mt-1">
                {settings.tagline}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "font-label text-label-lg text-primary border-b-2 border-classic-gold pb-1"
                      : "font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={ctaHref}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg transition-colors duration-150 hover:bg-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-classic-gold focus-visible:ring-offset-2"
            >
              <span>Book a Free Demo</span>
            </Link>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-outline-variant bg-surface px-4 py-4">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-3"
            >
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-label text-label-lg py-2 ${
                      active ? "text-primary" : "text-on-surface"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg"
              >
                <span>Book a Free Demo</span>
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
