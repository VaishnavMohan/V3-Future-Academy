import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function WhyChooseUsPage() {
  const cms = await getCMSData();
  const { whyChooseUsPage, siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Banner (White & Soft Ice Editorial) */}
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-14 lg:py-20 border-b border-outline-variant/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl flex flex-col gap-5">
              <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
                {whyChooseUsPage.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy text-balance">
                {whyChooseUsPage.headlinePrefix}{" "}
                <em className="italic text-tertiary font-normal">
                  {whyChooseUsPage.headlineHighlight}
                </em>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {whyChooseUsPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Three Core Pillars + Sample Parent Progress Card */}
        <section className="bg-surface py-16 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6">
                {whyChooseUsPage.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-surface-container-low border border-outline-variant flex items-start gap-4"
                  >
                    <span
                      className="material-symbols-outlined text-primary text-headline-sm mt-1"
                      aria-hidden="true"
                    >
                      {pillar.icon}
                    </span>
                    <div>
                      <h2 className="font-title text-title-lg text-primary">
                        {pillar.title}
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant mt-1">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sample Parent Progress Card */}
              <div className="lg:col-span-6 rounded-xl bg-deep-academy-navy text-on-primary p-6 sm:p-8 shadow-lg flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-mist-blue/25 pb-4">
                  <div>
                    <span className="font-mono text-mono-md text-tertiary-container">
                      {whyChooseUsPage.reportCard.tag}
                    </span>
                    <h3 className="font-title text-title-lg text-on-primary mt-1">
                      {whyChooseUsPage.reportCard.title}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-classic-gold text-charcoal-ink font-label text-label-md">
                    {whyChooseUsPage.reportCard.gradeBadge}
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  {whyChooseUsPage.reportCard.metrics.map((metric, idx) => (
                    <div key={idx} className="flex flex-col gap-1.5">
                      <div className="flex justify-between">
                        <span className="font-body text-body-md text-primary-container">
                          {metric.label}
                        </span>
                        <span className="font-mono text-mono-md text-tertiary-container tabular-nums">
                          {metric.score}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-charcoal-ink overflow-hidden">
                        <div
                          className="h-full rounded-full bg-classic-gold"
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg bg-charcoal-ink/50 border border-mist-blue/25 p-4">
                  <p className="font-body text-body-sm text-primary-container">
                    {whyChooseUsPage.reportCard.mentorSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="bg-surface-container-low py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                {whyChooseUsPage.comparisonTitle}
              </h2>
            </div>

            <div className="rounded-xl border border-outline-variant bg-surface overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-deep-academy-navy text-on-primary">
                    <th className="p-4 sm:p-5 font-label text-label-lg">
                      Learning Factor
                    </th>
                    <th className="p-4 sm:p-5 font-label text-label-lg text-tertiary-container">
                      V3 Future Academy (1-to-1)
                    </th>
                    <th className="p-4 sm:p-5 font-label text-label-lg text-primary-container">
                      Traditional Batch Tuition
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {whyChooseUsPage.comparisonRows.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 1 ? "bg-surface-container-low/50" : ""}
                    >
                      <td className="p-4 sm:p-5 font-title text-title-md text-primary">
                        {row.factor}
                      </td>
                      <td className="p-4 sm:p-5 font-body text-body-md text-on-surface">
                        {row.v3Value}
                      </td>
                      <td className="p-4 sm:p-5 font-body text-body-md text-on-surface-variant">
                        {row.batchValue}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
