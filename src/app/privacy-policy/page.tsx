import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const cms = await getCMSData();
  const { siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-12 lg:py-16 border-b border-outline-variant/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
              Legal &amp; Trust
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy mt-2">
              Privacy Policy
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
                1. Information We Collect
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                When you book a free demo class or apply as a tutor at{" "}
                {siteSettings.brandName}, we collect only the details you
                voluntarily provide—such as student name, parent/guardian name,
                student age, grade/curriculum, subject preferences, WhatsApp
                contact number, email address, and (for tutor applicants) your
                CV/Resume and teaching background.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                2. How We Use Your Information
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                We use your information strictly to schedule 1-to-1 demo
                sessions, match students with qualified subject mentors, share
                academic progress updates with parents, and review tutor
                applications. We never sell, rent, or trade your personal
                information to third parties.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                3. Children&apos;s Privacy
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Demo bookings and student enrollments for minors are managed
                through parents or legal guardians. All live 1-to-1 online
                classes are conducted in a safe, respectful environment with
                vetted educators.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                4. Website Analytics
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                We use lightweight, anonymous usage metrics (page views, device
                type, and button interactions) to improve our website experience
                without tracking sensitive personal data.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-sm text-primary">
                5. Data Retention &amp; Contact
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                You may request to update or delete your submitted information at
                any time by emailing{" "}
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="text-primary underline"
                >
                  {siteSettings.email}
                </a>{" "}
                or messaging us on WhatsApp at {siteSettings.phone}.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
