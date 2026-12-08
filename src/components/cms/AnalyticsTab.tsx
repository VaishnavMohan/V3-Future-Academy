"use client";

import { useCallback, useEffect, useState } from "react";

type RangeKey = "daily" | "weekly" | "monthly" | "all";

interface AnalyticsSummary {
  range: RangeKey;
  storageMode: "kv" | "local-file";
  liveVisitors: number;
  liveSessions: Array<{ path: string; lastSeen: number; device: string }>;
  users: number;
  views: number;
  clicks: number;
  pageViews: Record<string, number>;
  ctaClicks: Record<string, number>;
  devices: { mobile: number; desktop: number };
  sources: Record<string, number>;
  trend: Array<{
    date: string;
    views: number;
    visitors: number;
    clicks: number;
  }>;
  updatedAt: string;
}

const RANGE_LABELS: Array<{ key: RangeKey; label: string }> = [
  { key: "daily", label: "Daily (Today)" },
  { key: "weekly", label: "Weekly (7 Days)" },
  { key: "monthly", label: "Monthly (30 Days)" },
  { key: "all", label: "All Time" },
];

export function AnalyticsTab({
  totalLeadsCount,
}: {
  totalLeadsCount: number;
}) {
  const [range, setRange] = useState<RangeKey>("weekly");
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {
    try {
      const res = await fetch(`/api/analytics?range=${range}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as AnalyticsSummary;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    loadAnalytics();
    const timer = setInterval(loadAnalytics, 15000);
    return () => clearInterval(timer);
  }, [loadAnalytics]);

  if (loading && !data) {
    return (
      <div className="bg-surface rounded-xl border border-outline-variant p-10 text-center">
        <p className="font-body text-body-md text-on-surface-variant">
          Loading traffic &amp; marketing analytics...
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-surface rounded-xl border border-outline-variant p-10 text-center">
        <p className="font-body text-body-md text-error">
          Unable to load analytics right now.
        </p>
      </div>
    );
  }

  const totalDevices = data.devices.mobile + data.devices.desktop;
  const mobilePct =
    totalDevices > 0 ? Math.round((data.devices.mobile / totalDevices) * 100) : 0;
  const desktopPct = totalDevices > 0 ? 100 - mobilePct : 0;

  const conversionRate =
    data.users > 0 ? ((totalLeadsCount / data.users) * 100).toFixed(1) : "0.0";

  const topPages = Object.entries(data.pageViews).sort((a, b) => b[1] - a[1]);
  const topClicks = Object.entries(data.ctaClicks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const topSources = Object.entries(data.sources).sort((a, b) => b[1] - a[1]);
  const maxTrendViews = Math.max(1, ...data.trend.map((d) => d.views));

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-headline-md text-primary">
            Marketing &amp; Traffic Analytics
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Real-time visitors, unique users, CTA clicks, and traffic sources (auto-refreshes every 15s).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Time Range Filter Pills */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-outline-variant"
            role="group"
            aria-label="Filter analytics by time range"
          >
            {RANGE_LABELS.map((item) => {
              const active = range === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setRange(item.key)}
                  className={
                    active
                      ? "px-3.5 py-1.5 rounded-lg bg-deep-academy-navy text-on-primary font-label text-label-sm cursor-pointer transition-colors"
                      : "px-3.5 py-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low font-label text-label-sm cursor-pointer transition-colors"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={loadAnalytics}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-primary text-primary font-label text-label-sm hover:bg-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              refresh
            </span>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Helpful Storage Mode Notice for Vercel */}
      {data.storageMode !== "kv" && (
        <div className="rounded-xl bg-tertiary-container/70 border border-classic-gold/50 px-4 py-3 flex items-start gap-3">
          <span
            className="material-symbols-outlined text-tertiary text-title-md mt-0.5"
            aria-hidden="true"
          >
            info
          </span>
          <p className="font-body text-body-sm text-on-tertiary-container">
            <strong>Note:</strong> Analytics is currently using{" "}
            <code>local-file</code> / in-memory storage. On Vercel production,
            connect <strong>Upstash Redis</strong> in Vercel Storage (
            <code>KV_REST_API_URL</code>) so live visitors from mobile &amp;
            desktop share the same database across all serverless instances.
          </p>
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="rounded-xl bg-deep-academy-navy text-on-primary p-5 flex flex-col gap-1.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-tertiary-container uppercase tracking-wider">
              Live Visitors Now
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <p className="font-headline text-display-md-mobile text-on-primary tabular-nums">
            {data.liveVisitors}
          </p>
          <p className="font-body text-body-sm text-primary-container">
            Active in last 3 mins
          </p>
        </div>

        <div className="rounded-xl bg-surface border border-outline-variant p-5 flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
            Unique Users
          </span>
          <p className="font-headline text-display-md-mobile text-primary tabular-nums">
            {data.users}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {RANGE_LABELS.find((r) => r.key === range)?.label}
          </p>
        </div>

        <div className="rounded-xl bg-surface border border-outline-variant p-5 flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
            Page Views
          </span>
          <p className="font-headline text-display-md-mobile text-primary tabular-nums">
            {data.views}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {RANGE_LABELS.find((r) => r.key === range)?.label}
          </p>
        </div>

        <div className="rounded-xl bg-surface border border-outline-variant p-5 flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
            CTA Clicks
          </span>
          <p className="font-headline text-display-md-mobile text-primary tabular-nums">
            {data.clicks}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Buttons &amp; WhatsApp
          </p>
        </div>

        <div className="rounded-xl bg-tertiary-container/60 border border-classic-gold/40 p-5 flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-tertiary uppercase tracking-wider">
            Lead Conversion
          </span>
          <p className="font-headline text-display-md-mobile text-primary tabular-nums">
            {conversionRate}%
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {totalLeadsCount} total leads
          </p>
        </div>
      </div>

      {/* Live Sessions + Device Split + Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-4">
          <h3 className="font-title text-title-lg text-primary">
            Traffic Trend ({data.trend.length} Days)
          </h3>
          <div className="flex items-end gap-1.5 h-40 pt-4 overflow-x-auto">
            {data.trend.map((day) => {
              const heightPct = Math.max(
                6,
                Math.round((day.views / maxTrendViews) * 100)
              );
              return (
                <div
                  key={day.date}
                  className="flex-1 min-w-[20px] flex flex-col items-center justify-end h-full gap-1"
                >
                  <span className="font-mono text-[10px] text-primary tabular-nums">
                    {day.views > 0 ? day.views : ""}
                  </span>
                  <div
                    className="w-full max-w-[32px] rounded-t-md bg-deep-academy-navy transition-all"
                    style={{ height: `${heightPct}%` }}
                    title={`${day.date}: ${day.views} views, ${day.visitors} users, ${day.clicks} clicks`}
                  />
                  <span className="font-mono text-[9px] text-on-surface-variant">
                    {day.date.slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
          <div>
            <h3 className="font-title text-title-lg text-primary">
              Device Breakdown
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
              Mobile vs Desktop ({RANGE_LABELS.find((r) => r.key === range)?.label})
            </p>
            <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden flex mt-3">
              <div
                className="bg-classic-gold h-full"
                style={{ width: `${mobilePct}%` }}
              />
              <div
                className="bg-deep-academy-navy h-full"
                style={{ width: `${desktopPct}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 font-label text-label-sm">
              <span className="text-tertiary">
                Mobile: {mobilePct}% ({data.devices.mobile})
              </span>
              <span className="text-primary">
                Desktop: {desktopPct}% ({data.devices.desktop})
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant">
            <h4 className="font-label text-label-md text-primary mb-2">
              Currently Active Pages ({data.liveVisitors})
            </h4>
            {data.liveSessions.length === 0 ? (
              <p className="font-body text-body-sm text-on-surface-variant">
                No active public visitors in the last 3 minutes.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {data.liveSessions.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-mono text-label-sm"
                  >
                    {s.path} ({s.device})
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Breakdown Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-3">
          <h3 className="font-title text-title-md text-primary">Top Pages</h3>
          {topPages.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-variant">
              No page views recorded in this range.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {topPages.map(([path, count]) => (
                <div
                  key={path}
                  className="flex items-center justify-between py-1.5 border-b border-outline-variant/60 last:border-0"
                >
                  <span className="font-mono text-body-sm text-on-surface">
                    {path}
                  </span>
                  <span className="font-mono text-body-sm font-semibold text-primary tabular-nums">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-3">
          <h3 className="font-title text-title-md text-primary">
            Marketing Button Clicks
          </h3>
          {topClicks.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-variant">
              No CTA clicks recorded in this range.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {topClicks.map(([label, count]) => (
                <div
                  key={label}
                  className="flex items-center justify-between py-1.5 border-b border-outline-variant/60 last:border-0"
                >
                  <span className="font-body text-body-sm text-on-surface truncate pr-2">
                    {label}
                  </span>
                  <span className="font-mono text-body-sm font-semibold text-tertiary tabular-nums">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-3">
          <h3 className="font-title text-title-md text-primary">
            Traffic Sources
          </h3>
          {topSources.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-variant">
              No traffic sources recorded in this range.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {topSources.map(([src, count]) => (
                <div
                  key={src}
                  className="flex items-center justify-between py-1.5 border-b border-outline-variant/60 last:border-0"
                >
                  <span className="font-body text-body-sm text-on-surface">
                    {src}
                  </span>
                  <span className="font-mono text-body-sm font-semibold text-primary tabular-nums">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
