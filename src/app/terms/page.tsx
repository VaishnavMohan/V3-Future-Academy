import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const cms = await getCMSData();
  const { siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-12 lg:py-16 border-b border-outline-variant/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
              Legal &amp; Guidelines
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy mt-2">
              Terms &amp; Conditions
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              Last updated: December 2026 · {siteSettings.brandName}
            </p>
          </div>
        </section>

        <section className="bg-surface py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 text-on-surface">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                1. Acceptance of Terms
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                By accessing the {siteSettings.brandName} website, booking a
                free demo session, or enrolling in our online tutoring programs
                (1-to-1 Tuition, V3 Bloom KG School, or V3 Noor Quran Learning),
                you agree to comply with these Terms &amp; Conditions.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                2. Free Demo &amp; Class Scheduling
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Complimentary 30-minute demo classes are offered to help parents
                and students evaluate our teaching style prior to enrollment.
                Rescheduling requests for regular classes should be communicated
                to our coordinator at least 4 hours in advance.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                3. Code of Conduct
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Students, parents, and mentors are expected to maintain
                respectful communication during all online sessions. Learning
                materials shared during classes are for personal educational use
                only and may not be redistributed commercially.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                4. Tutor Applications
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Submitting a tutor application does not guarantee immediate
                placement. All candidates undergo qualification verification and
                a live teaching demonstration before onboarding.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                5. Contact Us
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                For questions regarding these terms, reach out to{" "}
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="text-primary underline"
                >
                  {siteSettings.email}
                </a>{" "}
                or {siteSettings.phone}.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
