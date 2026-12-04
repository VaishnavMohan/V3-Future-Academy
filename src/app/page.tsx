import { HomeInteractiveClient } from "@/components/HomeInteractiveClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getCMSData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCMSData();

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader settings={cms.siteSettings} ctaHref="#demo-enquiry" />
      <HomeInteractiveClient cms={cms} />
      <SiteFooter settings={cms.siteSettings} />
    </div>
  );
}
