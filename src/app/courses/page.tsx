import { CoursesFilterClient } from "@/components/CoursesFilterClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const cms = await getCMSData();
  const { coursesPage, siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Banner (White & Soft Ice Editorial) */}
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-14 lg:py-20 border-b border-outline-variant/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl flex flex-col gap-5">
              <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
                {coursesPage.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy text-balance">
                {coursesPage.headlinePrefix}{" "}
                <em className="italic text-tertiary font-normal">
                  {coursesPage.headlineHighlight}
                </em>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {coursesPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Filterable Grade Levels & Subjects */}
        <section className="bg-surface py-16 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <CoursesFilterClient levels={coursesPage.levels} />
          </div>
        </section>

        {/* How It Works Step-by-Step Student Onboarding Flow */}
        <section className="bg-surface-container-low py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {coursesPage.onboardingEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
                {coursesPage.onboardingTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {coursesPage.onboardingSteps.map((st, idx) => {
                const isLast = idx === coursesPage.onboardingSteps.length - 1;
                return (
                  <div
                    key={idx}
                    className={
                      isLast
                        ? "bg-tertiary-container/60 rounded-xl border border-classic-gold/40 p-6 flex flex-col gap-3"
                        : "bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-3"
                    }
                  >
                    <span className="font-mono text-mono-md text-tertiary">
                      {st.step}
                    </span>
                    <h3 className="font-title text-title-lg text-primary">
                      {st.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {st.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
