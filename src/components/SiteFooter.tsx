import Link from "next/link";
import { SiteSettings } from "@/lib/cms-types";

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const cleanWa = settings.whatsappNumber.replace(/[^0-9]/g, "");
  const waMessage =
    settings.whatsappGreetingText ||
    "Hello V3 Future Academy! I would like to enquire about your online classes.";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <footer className="bg-charcoal-ink text-on-primary pt-12 pb-20 border-t border-mist-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-headline italic text-title-lg text-tertiary-container">
                Learn Better. Grow Brighter. Succeed Together.
              </span>
              <span className="font-headline text-title-md text-on-primary">
                {settings.brandName}
              </span>
              <span className="font-body text-body-sm text-mist-blue">
                {settings.tagline} · 1-to-1 Live Online Tutoring
              </span>
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
            >
              <Link
                href="/"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                About Us
              </Link>
              <Link
                href="/courses"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Academic Levels
              </Link>
              <Link
                href="/why-choose-us"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Why Choose Us
              </Link>
              <Link
                href="/teach-with-us"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Teach With Us
              </Link>
              <Link
                href="/contact"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Contact
              </Link>
              <Link
                href="/privacy-policy"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="font-body text-body-sm text-primary-container hover:text-on-primary"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/admin"
                className="font-body text-body-sm text-mist-blue hover:text-tertiary-container"
              >
                CMS Admin
              </Link>
            </nav>
          </div>

          <div className="pt-6 border-t border-mist-blue/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="font-body text-body-sm text-mist-blue">
              {settings.copyrightText}
            </p>
            <p className="font-body text-body-sm text-primary-container">
              Made with{" "}
              <span aria-label="love" className="text-red-400">
                ❤️
              </span>{" "}
              by{" "}
              <a
                href="https://vaishnavmohan.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-tertiary-container hover:underline"
              >
                Vaishnav
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Widget */}
      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-deep-academy-navy text-pure-white border-2 border-classic-gold shadow-xl transition-transform duration-150 hover:scale-105 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-classic-gold focus-visible:ring-offset-2"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.69-.17 1.37z" />
          </svg>
        </a>
      </div>
    </>
  );
}
