import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  aggregateAnalyticsByRange,
  AnalyticsRange,
  getAnalyticsData,
  getAnalyticsStorageMode,
  pruneActiveSessions,
  recordAnalyticsEvent,
} from "@/lib/analytics";

export async function GET(req: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rangeParam = req.nextUrl.searchParams.get("range") || "weekly";
  const range: AnalyticsRange =
    rangeParam === "daily" ||
    rangeParam === "weekly" ||
    rangeParam === "monthly" ||
    rangeParam === "all"
      ? rangeParam
      : "weekly";

  const data = await getAnalyticsData();
  const activeSessions = pruneActiveSessions(data.activeSessions);
  const aggregated = aggregateAnalyticsByRange(data, range);

  const trendCount = aggregated.trendDays;
  const trend = Array.from({ length: trendCount }, (_, i) => {
    const d = new Date(Date.now() - (trendCount - 1 - i) * 24 * 60 * 60 * 1000)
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
      range,
      storageMode: getAnalyticsStorageMode(),
      liveVisitors: Object.keys(activeSessions).length,
      liveSessions: Object.values(activeSessions),
      users: aggregated.users,
      views: aggregated.views,
      clicks: aggregated.clicks,
      pageViews: aggregated.pageViews,
      ctaClicks: aggregated.ctaClicks,
      devices: aggregated.devices,
      sources: aggregated.sources,
      trend,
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
    if (path.startsWith("/admin")) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const ua = req.headers.get("user-agent") || "";
    const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      ua
    );
    const device =
      body.device === "mobile" || (body.device !== "desktop" && isMobileUa)
        ? "mobile"
        : "desktop";

    await recordAnalyticsEvent({
      type: body.type || "pageview",
      path,
      visitorId: body.visitorId || "",
      sessionId: body.sessionId || "",
      device,
      source: body.source || "Direct",
      label: body.label,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
