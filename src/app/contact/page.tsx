import { DemoBookingForm } from "@/components/DemoBookingForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const cms = await getCMSData();
  const { contactPage, siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} ctaHref="#demo-form-section" />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-deep-academy-navy text-on-primary py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl flex flex-col gap-4">
              <span className="font-label text-label-md text-tertiary-container uppercase tracking-wider">
                {contactPage.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                {contactPage.title}
              </h1>
              <p className="font-body text-body-lg text-primary-container text-pretty">
                {contactPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Lead Capture Form + Official Contact Details */}
        <section
          id="demo-form-section"
          className="bg-surface-container-low py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Official Contact Details */}
              <div className="lg:col-span-5 rounded-xl bg-deep-academy-navy text-on-primary p-8 flex flex-col gap-6">
                <div>
                  <h2 className="font-headline text-headline-md text-on-primary">
                    {contactPage.detailsTitle}
                  </h2>
                  <p className="font-body text-body-md text-primary-container mt-1">
                    {contactPage.detailsSubtitle}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-2 border-t border-mist-blue/25">
                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-tertiary-container text-title-lg mt-0.5"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <div>
                      <p className="font-label text-label-md text-tertiary-container">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="font-mono text-mono-md text-on-primary tabular-nums">
                        {siteSettings.phone}
                      </p>
                      {siteSettings.secondaryPhone && (
                        <p className="font-mono text-body-sm text-primary-container tabular-nums mt-0.5">
                          India: {siteSettings.secondaryPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-tertiary-container text-title-lg mt-0.5"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <div>
                      <p className="font-label text-label-md text-tertiary-container">
                        Admissions Email
                      </p>
                      <p className="font-body text-body-md text-on-primary">
                        {siteSettings.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-tertiary-container text-title-lg mt-0.5"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <div>
                      <p className="font-label text-label-md text-tertiary-container">
                        Operating Hours
                      </p>
                      <p className="font-body text-body-md text-on-primary">
                        {siteSettings.operatingHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-mist-blue/25 flex flex-col gap-3">
                  <span className="font-label text-label-md text-tertiary-container">
                    Connect With Us
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={siteSettings.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-charcoal-ink/50 border border-mist-blue/30 font-label text-label-md text-on-primary hover:bg-charcoal-ink"
                    >
                      Instagram
                    </a>
                    <a
                      href={siteSettings.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-charcoal-ink/50 border border-mist-blue/30 font-label text-label-md text-on-primary hover:bg-charcoal-ink"
                    >
                      YouTube
                    </a>
                    <a
                      href={siteSettings.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-charcoal-ink/50 border border-mist-blue/30 font-label text-label-md text-on-primary hover:bg-charcoal-ink"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Full Demo Enquiry Form */}
              <div className="lg:col-span-7 rounded-xl bg-surface border border-outline-variant p-6 sm:p-8 shadow-sm">
                <DemoBookingForm
                  sourcePage="Contact"
                  submitLabel={contactPage.formSubmitText}
                  successMessage={contactPage.formSuccessText}
                  helperText="Instant notification sent to our admissions desk."
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
