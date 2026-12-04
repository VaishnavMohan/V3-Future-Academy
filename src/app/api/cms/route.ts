import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { CMSData } from "@/lib/cms-types";
import { DEFAULT_CMS_DATA } from "@/lib/default-cms";
import { getCMSData, saveCMSData } from "@/lib/storage";

export async function GET() {
  const data = await getCMSData();
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(req: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as CMSData;
    if (!body || !body.siteSettings || !body.homePage) {
      return NextResponse.json(
        { error: "Invalid CMS payload." },
        { status: 400 }
      );
    }

    const result = await saveCMSData(body);
    return NextResponse.json({
      ok: true,
      storage: result.storage,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to save CMS data." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === "reset") {
      await saveCMSData(DEFAULT_CMS_DATA);
      return NextResponse.json({ ok: true, data: DEFAULT_CMS_DATA });
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to process" }, { status: 500 });
  }
}
