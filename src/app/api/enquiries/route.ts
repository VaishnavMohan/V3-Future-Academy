import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { sendEnquiryNotification } from "@/lib/mailer";
import { addEnquiry, getCMSData, getEnquiries } from "@/lib/storage";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json(enquiries, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      studentName?: string;
      parentName?: string;
      studentAge?: string;
      gradeSyllabus?: string;
      curriculum?: string;
      subject?: string;
      phone?: string;
      preferredTime?: string;
      sourcePage?: string;
    };

    const studentName = (body.studentName || "").trim();
    const parentName = (body.parentName || "").trim();
    const studentAge = (body.studentAge || "").trim();
    const gradeSyllabus = (body.gradeSyllabus || "").trim();
    const curriculum = (body.curriculum || "").trim();
    const subject = (body.subject || "").trim();
    const phone = (body.phone || "").trim();
    const preferredTime = (body.preferredTime || "").trim();
    const sourcePage = (body.sourcePage || "Home").trim();

    if (!studentName || !gradeSyllabus || !subject || !phone || !preferredTime) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const created = await addEnquiry({
      studentName,
      parentName,
      studentAge,
      gradeSyllabus,
      curriculum,
      subject,
      phone,
      preferredTime,
      sourcePage,
    });

    const cms = await getCMSData();
    const mailResult = await sendEnquiryNotification(created, cms.siteSettings);

    return NextResponse.json(
      { ok: true, enquiry: created, emailSent: mailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}
