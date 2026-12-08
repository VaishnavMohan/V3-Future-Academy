import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { sendTutorApplicationNotification } from "@/lib/mailer";
import {
  addTutorApplication,
  getCMSData,
  getTutorApplications,
} from "@/lib/storage";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = await getTutorApplications();
  return NextResponse.json(list, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      fullName?: string;
      whatsappNumber?: string;
      email?: string;
      currentLocation?: string;
      qualification?: string;
      subjects?: string[];
      otherSubject?: string;
      gradeLevels?: string[];
      yearsExperience?: string;
      onlineExperience?: string;
      availability?: string;
      expectedHourlyFee?: string;
      resumeUrl?: string;
      resumeName?: string;
    };

    const fullName = (body.fullName || "").trim();
    const whatsappNumber = (body.whatsappNumber || "").trim();
    const email = (body.email || "").trim();
    const currentLocation = (body.currentLocation || "").trim();
    const qualification = (body.qualification || "").trim();
    const subjects = Array.isArray(body.subjects) ? body.subjects : [];
    const otherSubject = (body.otherSubject || "").trim();
    const gradeLevels = Array.isArray(body.gradeLevels) ? body.gradeLevels : [];
    const yearsExperience = (body.yearsExperience || "").trim();
    const onlineExperience = (body.onlineExperience || "").trim();
    const availability = (body.availability || "").trim();
    const expectedHourlyFee = (body.expectedHourlyFee || "").trim();
    const resumeUrl = (body.resumeUrl || "").trim();
    const resumeName = (body.resumeName || "").trim();

    if (
      !fullName ||
      !whatsappNumber ||
      !email ||
      !currentLocation ||
      !qualification ||
      (subjects.length === 0 && !otherSubject) ||
      gradeLevels.length === 0 ||
      !yearsExperience ||
      !onlineExperience ||
      !availability ||
      !expectedHourlyFee ||
      !resumeUrl
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields and upload your CV/Resume." },
        { status: 400 }
      );
    }

    const created = await addTutorApplication({
      fullName,
      whatsappNumber,
      email,
      currentLocation,
      qualification,
      subjects,
      otherSubject,
      gradeLevels,
      yearsExperience,
      onlineExperience,
      availability,
      expectedHourlyFee,
      resumeUrl,
      resumeName,
    });

    const cms = await getCMSData();
    const mailResult = await sendTutorApplicationNotification(
      created,
      cms.siteSettings
    );

    return NextResponse.json(
      { ok: true, application: created, emailSent: mailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit tutor application." },
      { status: 500 }
    );
  }
}
