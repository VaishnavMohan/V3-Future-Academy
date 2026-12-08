import { promises as fs } from "fs";
import path from "path";

export interface AnalyticsDaily {
  date: string; // YYYY-MM-DD
  views: number;
  uniqueVisitors: string[];
  clicks: number;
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
    return JSON.parse(data.result) as AnalyticsData;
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
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(value)),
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
  const cutoff = now - 2 * 60 * 1000; // 2 minutes window for "live"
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

  // Prune stale live sessions
  data.activeSessions = pruneActiveSessions(data.activeSessions, now);
  if (payload.sessionId) {
    data.activeSessions[payload.sessionId] = {
      path: payload.path || "/",
      lastSeen: now,
      device: payload.device,
    };
  }

  // Ensure today's bucket exists
  if (!data.daily[today]) {
    data.daily[today] = {
      date: today,
      views: 0,
      uniqueVisitors: [],
      clicks: 0,
    };
  }

  // Cap uniqueVisitors arrays cleanly
  if (
    payload.visitorId &&
    !data.uniqueVisitors.includes(payload.visitorId) &&
    data.uniqueVisitors.length < 50000
  ) {
    data.uniqueVisitors.push(payload.visitorId);
  }

  if (
    payload.visitorId &&
    !data.daily[today].uniqueVisitors.includes(payload.visitorId) &&
    data.daily[today].uniqueVisitors.length < 10000
  ) {
    data.daily[today].uniqueVisitors.push(payload.visitorId);
  }

  if (payload.type === "pageview") {
    data.totalViews += 1;
    data.daily[today].views += 1;
    const pageKey = payload.path || "/";
    data.pageViews[pageKey] = (data.pageViews[pageKey] || 0) + 1;

    if (payload.device === "mobile") data.devices.mobile += 1;
    else data.devices.desktop += 1;

    const src = (payload.source || "Direct").trim() || "Direct";
    data.sources[src] = (data.sources[src] || 0) + 1;
  } else if (payload.type === "click" && payload.label) {
    const labelKey = payload.label.slice(0, 60);
    data.ctaClicks[labelKey] = (data.ctaClicks[labelKey] || 0) + 1;
    data.daily[today].clicks += 1;
  }

  await saveAnalyticsData(data);
}
