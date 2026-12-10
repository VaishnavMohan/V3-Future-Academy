import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TutorApplicationForm } from "@/components/TutorApplicationForm";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function TeachWithUsPage() {
  const cms = await getCMSData();
  const { tutorPage, siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Banner (White & Soft Ice Editorial) */}
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-14 lg:py-20 border-b border-outline-variant/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl flex flex-col gap-4">
              <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
                {tutorPage.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy text-balance">
                {tutorPage.headlinePrefix}{" "}
                <em className="italic text-tertiary font-normal">
                  {tutorPage.headlineHighlight}
                </em>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {tutorPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Open Educator Training Workshops + V3 Tutor Connect */}
        <section className="bg-surface py-14 lg:py-16 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
              <div className="lg:col-span-7 flex flex-col gap-3">
                <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                  {tutorPage.workshopsEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
                  {tutorPage.workshopsTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {tutorPage.workshopsSubtitle}
                </p>
              </div>
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-outline-variant shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tutorPage.workshopsImageUrl}
                  alt={tutorPage.workshopsImageAlt}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {tutorPage.workshopsCards.map((card, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-outline-variant bg-surface-container-low p-6 flex flex-col gap-2"
                >
                  <h3 className="font-title text-title-lg text-primary">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-xl bg-deep-academy-navy text-on-primary p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-label-sm text-tertiary-container uppercase tracking-wider">
                  {tutorPage.communityEyebrow}
                </span>
                <h3 className="font-headline text-headline-sm text-on-primary mt-1">
                  {tutorPage.communityTitle}
                </h3>
                <p className="font-body text-body-sm text-primary-container mt-1 max-w-2xl">
                  {tutorPage.communityBody}
                </p>
              </div>
              <a
                href={`https://wa.me/${siteSettings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  "Hello V3 Future Academy! I would like to join V3 Tutor Connect for online tutor workshops and teaching updates."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-classic-gold text-charcoal-ink font-label text-label-md hover:bg-tertiary-container transition-colors shrink-0"
              >
                <span>{tutorPage.communityCtaText}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Split Sidebar + Application Form */}
        <section className="bg-surface-container-low py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Faculty Perks Card */}
              <aside className="lg:col-span-4 rounded-2xl bg-deep-academy-navy text-on-primary p-6 sm:p-8 flex flex-col gap-6 lg:sticky lg:top-24">
                <div>
                  <h2 className="font-headline text-headline-md text-on-primary">
                    {tutorPage.sidebarTitle}
                  </h2>
                  <p className="font-body text-body-md text-primary-container mt-2">
                    {tutorPage.sidebarBody}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-2 border-t border-mist-blue/25">
                  {tutorPage.perks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-md bg-charcoal-ink/60 border border-mist-blue/30 flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-tertiary-container text-title-md"
                          aria-hidden="true"
                        >
                          {perk.icon}
                        </span>
                      </div>
                      <div>
                        <p className="font-title text-title-md text-on-primary">
                          {perk.title}
                        </p>
                        <p className="font-body text-body-sm text-primary-container mt-0.5">
                          {perk.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-mist-blue/25 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-tertiary-container uppercase tracking-wider">
                    Faculty Support Desk
                  </span>
                  <p className="font-mono text-mono-md text-on-primary">
                    {siteSettings.phone}
                  </p>
                  <p className="font-body text-body-sm text-primary-container">
                    {siteSettings.email}
                  </p>
                </div>
              </aside>

              {/* Right Application Form */}
              <div className="lg:col-span-8 rounded-2xl bg-surface border border-outline-variant p-6 sm:p-8 lg:p-10 shadow-sm">
                <TutorApplicationForm tutorPage={tutorPage} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
