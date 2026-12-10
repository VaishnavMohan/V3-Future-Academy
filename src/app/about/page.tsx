import Link from "next/link";
import { AboutPillarsClient } from "@/components/AboutPillarsClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const cms = await getCMSData();
  const { aboutPage, siteSettings } = cms;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={siteSettings} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Banner (White & Soft Ice Editorial) */}
        <section className="bg-gradient-to-b from-soft-ice-tint via-pure-white to-pure-white text-on-surface py-14 lg:py-20 border-b border-outline-variant/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl flex flex-col gap-5">
              <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
                {aboutPage.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-academy-navy text-balance">
                {aboutPage.headlinePrefix}{" "}
                <em className="italic text-tertiary font-normal">
                  {aboutPage.headlineHighlight}
                </em>
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {aboutPage.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Vision, Mission & Values Explorer */}
        <section className="bg-surface py-16 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <AboutPillarsClient about={aboutPage} />

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={aboutPage.imageUrl}
                    alt={aboutPage.imageAlt}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching Methodology & Mentorship Standards */}
        <section className="bg-surface-container-low py-16 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                {aboutPage.methodologyEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary mt-2 text-balance">
                {aboutPage.methodologyTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aboutPage.stages.map((st, idx) => (
                <article
                  key={idx}
                  className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-3"
                >
                  <span className="font-mono text-mono-md text-tertiary">
                    {st.stage}
                  </span>
                  <h3 className="font-title text-title-lg text-primary">
                    {st.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {st.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band (Warm Cream & White) */}
        <section className="bg-tertiary-container/50 text-on-surface py-14 border-t border-classic-gold/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-headline text-headline-md text-deep-academy-navy">
                {aboutPage.ctaTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                {aboutPage.ctaSubtitle}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-lg hover:bg-secondary transition-colors shadow-sm"
            >
              <span>{aboutPage.ctaButtonText}</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter settings={siteSettings} />
    </div>
  );
}
