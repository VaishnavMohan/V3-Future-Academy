"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
    { href: "/", label: "Home", icon: "home" },
    { href: "/about", label: "About Us", icon: "info" },
    { href: "/courses", label: "Academic Levels", icon: "menu_book" },
    { href: "/why-choose-us", label: "Why Choose Us", icon: "verified" },
    { href: "/teach-with-us", label: "Teach With Us", icon: "co_present" },
    { href: "/contact", label: "Contact", icon: "mail" },
  ];

  // Lock background page scroll when mobile navigation drawer is open
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  const cleanWa = settings.whatsappNumber.replace(/[^0-9]/g, "");
  const waMessage =
    settings.whatsappGreetingText ||
    "Hello V3 Future Academy! I would like to enquire about your online classes.";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      {/* Top Academic Utility Strip */}
      <div className="bg-charcoal-ink text-on-primary border-b border-mist-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-body text-[11px] sm:text-body-sm text-primary-container leading-snug truncate w-full sm:w-auto">
            {settings.utilityBannerText}
          </p>
          <Link
            href={ctaHref}
            className="hidden sm:inline-block font-label text-label-md text-tertiary-container hover:text-on-primary transition-colors shrink-0"
          >
            {settings.utilityCtaText}
          </Link>
        </div>
      </div>

      {/* Editorial Masthead */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Brand Crest */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded min-w-0 shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={settings.logoUrl || "/images/logo.png"}
              alt={`${settings.brandName} crest logo`}
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain rounded shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md sm:text-title-lg text-primary tracking-tight leading-none truncate">
                {settings.brandName}
              </span>
              <span className="font-label text-[10px] sm:text-label-sm text-secondary uppercase tracking-widest mt-1 truncate">
                {settings.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Pill-Framed Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/80"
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
                      ? "px-3.5 py-1.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md shadow-2xs transition-colors whitespace-nowrap"
                      : "px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface font-label text-label-md transition-colors whitespace-nowrap"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={ctaHref}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-classic-gold text-charcoal-ink font-label text-label-md shadow-xs transition-colors duration-150 hover:bg-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-classic-gold focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>{settings.headerCtaText || "Book a Free Demo"}</span>
              <span
                className="material-symbols-outlined text-body-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant bg-surface-container-low text-primary hover:bg-secondary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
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
      </header>

      {/* Professional Slide-Over Mobile Drawer (background scroll locked) */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-charcoal-ink/60 backdrop-blur-xs flex justify-end"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            aria-label="Mobile navigation drawer"
            className="w-full max-w-xs bg-surface h-full shadow-2xl border-l border-outline-variant flex flex-col justify-between overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 flex flex-col gap-5">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings.logoUrl || "/images/logo.png"}
                    alt={`${settings.brandName} logo`}
                    className="h-9 w-9 object-contain rounded"
                  />
                  <div className="flex flex-col">
                    <span className="font-headline text-title-md text-primary leading-none">
                      {settings.brandName}
                    </span>
                    <span className="font-label text-[10px] text-secondary uppercase tracking-wider mt-0.5">
                      {settings.tagline}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    close
                  </span>
                </button>
              </div>

              {/* Drawer Links */}
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={
                        active
                          ? "flex items-center justify-between px-3.5 py-3 rounded-xl bg-deep-academy-navy text-on-primary font-label text-label-md shadow-xs"
                          : "flex items-center justify-between px-3.5 py-3 rounded-xl text-on-surface hover:bg-surface-container-low font-label text-label-md transition-colors"
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`material-symbols-outlined text-title-md ${
                            active ? "text-tertiary-container" : "text-secondary"
                          }`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`material-symbols-outlined text-body-md ${
                          active ? "text-tertiary-container" : "text-outline"
                        }`}
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer CTA & Quick Contact */}
            <div className="p-5 bg-surface-container-low border-t border-outline-variant flex flex-col gap-3">
              <Link
                href={ctaHref}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-classic-gold text-charcoal-ink font-label text-label-lg shadow-sm"
              >
                <span>{settings.headerCtaText || "Book a Free Demo"}</span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-surface border border-outline-variant font-label text-label-sm text-primary"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-surface border border-outline-variant font-label text-label-sm text-primary"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    call
                  </span>
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
