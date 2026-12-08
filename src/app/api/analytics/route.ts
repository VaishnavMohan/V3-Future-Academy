import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  getAnalyticsData,
  pruneActiveSessions,
  recordAnalyticsEvent,
} from "@/lib/analytics";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getAnalyticsData();
  const activeSessions = pruneActiveSessions(data.activeSessions);
  const today = new Date().toISOString().slice(0, 10);
  const todayBucket = data.daily[today] || {
    date: today,
    views: 0,
    uniqueVisitors: [],
    clicks: 0,
  };

  const totalClicks = Object.values(data.ctaClicks).reduce((a, b) => a + b, 0);

  // Last 7 days sorted chronologically
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const bucket = data.daily[d];
    return {
      date: d,
      views: bucket?.views || 0,
      visitors: bucket?.uniqueVisitors?.length || 0,
      clicks: bucket?.clicks || 0,
    };
  });

  return NextResponse.json(
    {
      liveVisitors: Object.keys(activeSessions).length,
      liveSessions: Object.values(activeSessions),
      totalUsers: data.uniqueVisitors.length,
      totalViews: data.totalViews,
      totalClicks,
      todayViews: todayBucket.views,
      todayVisitors: todayBucket.uniqueVisitors.length,
      todayClicks: todayBucket.clicks,
      pageViews: data.pageViews,
      ctaClicks: data.ctaClicks,
      devices: data.devices,
      sources: data.sources,
      last7Days,
      updatedAt: data.updatedAt,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      type?: "pageview" | "heartbeat" | "click";
      path?: string;
      visitorId?: string;
      sessionId?: string;
      device?: "mobile" | "desktop";
      source?: string;
      label?: string;
    };

    const path = body.path || "/";
    // Skip tracking admin pages
    if (path.startsWith("/admin")) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    await recordAnalyticsEvent({
      type: body.type || "pageview",
      path,
      visitorId: body.visitorId || "",
      sessionId: body.sessionId || "",
      device: body.device === "mobile" ? "mobile" : "desktop",
      source: body.source || "Direct",
      label: body.label,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
