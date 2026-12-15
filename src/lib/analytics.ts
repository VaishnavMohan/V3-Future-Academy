import { promises as fs } from "fs";
import path from "path";

export type AnalyticsRange = "daily" | "weekly" | "monthly" | "all";

export interface AnalyticsDaily {
  date: string; // YYYY-MM-DD
  views: number;
  uniqueVisitors: string[];
  clicks: number;
  pageViews?: Record<string, number>;
  ctaClicks?: Record<string, number>;
  devices?: { mobile: number; desktop: number };
  sources?: Record<string, number>;
}

export interface AnalyticsData {
  totalViews: number;
  uniqueVisitors: string[];
  pageViews: Record<string, number>;
  ctaClicks: Record<string, number>;
  devices: { mobile: number; desktop: number };
  sources: Record<string, number>;
  daily: Record<string, AnalyticsDaily>;
  activeSessions: Record<string, { path: string; lastSeen: number; device: string }>;
  updatedAt: string;
}

const DEFAULT_ANALYTICS: AnalyticsData = {
  totalViews: 0,
  uniqueVisitors: [],
  pageViews: {},
  ctaClicks: {},
  devices: { mobile: 0, desktop: 0 },
  sources: {},
  daily: {},
  activeSessions: {},
  updatedAt: new Date().toISOString(),
};

const DATA_DIR = path.join(process.cwd(), "data");
const ANALYTICS_FILE = path.join(DATA_DIR, "analytics.json");
const ANALYTICS_KV_KEY = "v3_academy:analytics";

let memoryAnalyticsCache: AnalyticsData | null = null;

function getKvConfig() {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export function getAnalyticsStorageMode(): "kv" | "local-file" {
  return getKvConfig() ? "kv" : "local-file";
}

async function kvGet(): Promise<AnalyticsData | null> {
  const kv = getKvConfig();
  if (!kv) return null;
  try {
    const res = await fetch(
      `${kv.url}/get/${encodeURIComponent(ANALYTICS_KV_KEY)}`,
      {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { result: string | null };
    if (!data.result) return null;
    let parsed: unknown = JSON.parse(data.result);
    if (typeof parsed === "string") {
      try {
        parsed = JSON.parse(parsed);
      } catch {
        return null;
      }
    }
    return typeof parsed === "object" && parsed !== null
      ? (parsed as AnalyticsData)
      : null;
  } catch {
    return null;
  }
}

async function kvSet(value: AnalyticsData): Promise<void> {
  const kv = getKvConfig();
  if (!kv) return;
  try {
    await fetch(`${kv.url}/set/${encodeURIComponent(ANALYTICS_KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "text/plain; charset=utf-8",
      },
      body: JSON.stringify(value),
      cache: "no-store",
    });
  } catch {
    // ignore
  }
}

export async function getAnalyticsData(): Promise<AnalyticsData> {
  const kv = await kvGet();
  if (kv) {
    return { ...DEFAULT_ANALYTICS, ...kv };
  }

  try {
    const raw = await fs.readFile(ANALYTICS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<AnalyticsData>;
    const merged: AnalyticsData = { ...DEFAULT_ANALYTICS, ...parsed };
    memoryAnalyticsCache = merged;
    return merged;
  } catch {
    if (memoryAnalyticsCache) return memoryAnalyticsCache;
    return { ...DEFAULT_ANALYTICS };
  }
}

export async function saveAnalyticsData(data: AnalyticsData): Promise<void> {
  const updated: AnalyticsData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  memoryAnalyticsCache = updated;

  if (getKvConfig()) {
    await kvSet(updated);
    return;
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      ANALYTICS_FILE,
      JSON.stringify(updated, null, 2),
      "utf-8"
    );
  } catch {
    // Read-only FS fallback
  }
}

export function pruneActiveSessions(
  sessions: AnalyticsData["activeSessions"],
  now = Date.now()
): AnalyticsData["activeSessions"] {
  const cutoff = now - 3 * 60 * 1000; // 3 minutes window for live visitors
  const next: AnalyticsData["activeSessions"] = {};
  for (const [id, info] of Object.entries(sessions || {})) {
    if (info && info.lastSeen >= cutoff) {
      next[id] = info;
    }
  }
  return next;
}

export async function recordAnalyticsEvent(payload: {
  type: "pageview" | "heartbeat" | "click";
  path: string;
  visitorId: string;
  sessionId: string;
  device: "mobile" | "desktop";
  source?: string;
  label?: string;
}) {
  const data = await getAnalyticsData();
  const now = Date.now();
  const today = new Date().toISOString().slice(0, 10);

  // Prune stale live sessions and update current session
  data.activeSessions = pruneActiveSessions(data.activeSessions, now);
  if (payload.sessionId) {
    data.activeSessions[payload.sessionId] = {
      path: payload.path || "/",
      lastSeen: now,
      device: payload.device,
    };
  }

  // Ensure today's bucket exists with granular breakdowns
  if (!data.daily[today]) {
    data.daily[today] = {
      date: today,
      views: 0,
      uniqueVisitors: [],
      clicks: 0,
      pageViews: {},
      ctaClicks: {},
      devices: { mobile: 0, desktop: 0 },
      sources: {},
    };
  }
  const dayBucket = data.daily[today];
  dayBucket.pageViews = dayBucket.pageViews || {};
  dayBucket.ctaClicks = dayBucket.ctaClicks || {};
  dayBucket.devices = dayBucket.devices || { mobile: 0, desktop: 0 };
  dayBucket.sources = dayBucket.sources || {};

  if (
    payload.visitorId &&
    !data.uniqueVisitors.includes(payload.visitorId) &&
    data.uniqueVisitors.length < 50000
  ) {
    data.uniqueVisitors.push(payload.visitorId);
  }

  if (
    payload.visitorId &&
    !dayBucket.uniqueVisitors.includes(payload.visitorId) &&
    dayBucket.uniqueVisitors.length < 10000
  ) {
    dayBucket.uniqueVisitors.push(payload.visitorId);
  }

  if (payload.type === "pageview") {
    data.totalViews += 1;
    dayBucket.views += 1;

    const pageKey = payload.path || "/";
    data.pageViews[pageKey] = (data.pageViews[pageKey] || 0) + 1;
    dayBucket.pageViews[pageKey] = (dayBucket.pageViews[pageKey] || 0) + 1;

    if (payload.device === "mobile") {
      data.devices.mobile += 1;
      dayBucket.devices.mobile += 1;
    } else {
      data.devices.desktop += 1;
      dayBucket.devices.desktop += 1;
    }

    const src = (payload.source || "Direct").trim() || "Direct";
    data.sources[src] = (data.sources[src] || 0) + 1;
    dayBucket.sources[src] = (dayBucket.sources[src] || 0) + 1;
  } else if (payload.type === "click" && payload.label) {
    const labelKey = payload.label.slice(0, 60);
    data.ctaClicks[labelKey] = (data.ctaClicks[labelKey] || 0) + 1;
    dayBucket.clicks += 1;
    dayBucket.ctaClicks[labelKey] = (dayBucket.ctaClicks[labelKey] || 0) + 1;
  }

  await saveAnalyticsData(data);
}

function mergeCounts(
  target: Record<string, number>,
  source?: Record<string, number>
) {
  if (!source) return;
  for (const [k, v] of Object.entries(source)) {
    target[k] = (target[k] || 0) + v;
  }
}

export function aggregateAnalyticsByRange(
  data: AnalyticsData,
  range: AnalyticsRange
) {
  const now = Date.now();
  const todayStr = new Date(now).toISOString().slice(0, 10);

  if (range === "all") {
    const totalClicks = Object.values(data.ctaClicks).reduce(
      (a, b) => a + b,
      0
    );
    return {
      users: data.uniqueVisitors.length,
      views: data.totalViews,
      clicks: totalClicks,
      pageViews: data.pageViews,
      ctaClicks: data.ctaClicks,
      devices: data.devices,
      sources: data.sources,
      trendDays: 14,
    };
  }

  const daysBack = range === "daily" ? 1 : range === "weekly" ? 7 : 30;
  const visitorSet = new Set<string>();
  let views = 0;
  let clicks = 0;
  const pageViews: Record<string, number> = {};
  const ctaClicks: Record<string, number> = {};
  const devices = { mobile: 0, desktop: 0 };
  const sources: Record<string, number> = {};

  for (let i = 0; i < daysBack; i++) {
    const dStr =
      i === 0
        ? todayStr
        : new Date(now - i * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const bucket = data.daily[dStr];
    if (!bucket) continue;

    views += bucket.views || 0;
    clicks += bucket.clicks || 0;
    (bucket.uniqueVisitors || []).forEach((v) => visitorSet.add(v));
    mergeCounts(pageViews, bucket.pageViews);
    mergeCounts(ctaClicks, bucket.ctaClicks);
    if (bucket.devices) {
      devices.mobile += bucket.devices.mobile || 0;
      devices.desktop += bucket.devices.desktop || 0;
    }
    mergeCounts(sources, bucket.sources);
  }

  return {
    users: visitorSet.size,
    views,
    clicks,
    pageViews,
    ctaClicks,
    devices,
    sources,
    trendDays: daysBack === 1 ? 7 : daysBack,
  };
}
