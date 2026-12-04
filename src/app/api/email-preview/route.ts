import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { buildEnquiryEmailHtml } from "@/lib/email-template";
import { getCMSData } from "@/lib/storage";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cms = await getCMSData();
  const sampleHtml = buildEnquiryEmailHtml(
    {
      id: "sample",
      studentName: "Aarav Sharma",
      gradeSyllabus: "V3 Bloom (Online KG School)",
      subject: "Phonics, Numeracy & Early Years",
      phone: "00965 65910346",
      preferredTime: "Evening",
      sourcePage: "Home",
      status: "new",
      notes: "",
      createdAt: new Date().toISOString(),
    },
    cms.siteSettings
  );

  return new NextResponse(sampleHtml, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
