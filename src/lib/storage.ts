import { promises as fs } from "fs";
import path from "path";
import { CMSData, DemoEnquiry } from "./cms-types";
import { DEFAULT_CMS_DATA } from "./default-cms";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms-data.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

const CMS_KV_KEY = "v3_academy:cms_data";
const ENQUIRIES_KV_KEY = "v3_academy:enquiries";

// In-memory fallback for ephemeral serverless environments without KV configured
let memoryCmsCache: CMSData | null = null;
let memoryEnquiriesCache: DemoEnquiry[] | null = null;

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

async function kvGet<T>(key: string): Promise<T | null> {
  const kv = getKvConfig();
  if (!kv) return null;
  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result: string | null };
    if (!data.result) return null;
    return JSON.parse(data.result) as T;
  } catch {
    return null;
  }
}

async function kvSet<T>(key: string, value: T): Promise<boolean> {
  const kv = getKvConfig();
  if (!kv) return false;
  try {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(value)),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function mergeWithDefaults(parsed: Partial<CMSData>): CMSData {
  const defHome = DEFAULT_CMS_DATA.homePage;
  const pHome = parsed.homePage || ({} as Partial<CMSData["homePage"]>);
  const pCarousel = pHome.carouselSection || defHome.carouselSection;
  const pEarly = pHome.earlyYearsSection || defHome.earlyYearsSection;

  return {
    ...DEFAULT_CMS_DATA,
    ...parsed,
    siteSettings: {
      ...DEFAULT_CMS_DATA.siteSettings,
      ...(parsed.siteSettings || {}),
      socialLinks: {
        ...DEFAULT_CMS_DATA.siteSettings.socialLinks,
        ...(parsed.siteSettings?.socialLinks || {}),
      },
    },
    homePage: {
      ...defHome,
      ...pHome,
      hero: { ...defHome.hero, ...(pHome.hero || {}) },
      liveClassroom: {
        ...defHome.liveClassroom,
        ...(pHome.liveClassroom || {}),
      },
      difference: { ...defHome.difference, ...(pHome.difference || {}) },
      howItWorks: { ...defHome.howItWorks, ...(pHome.howItWorks || {}) },
      storiesSection: {
        ...defHome.storiesSection,
        ...(pHome.storiesSection || {}),
      },
      carouselSection: {
        ...defHome.carouselSection,
        ...pCarousel,
        slides: Array.isArray(pCarousel.slides)
          ? pCarousel.slides
          : defHome.carouselSection.slides,
      },
      earlyYearsSection: {
        ...defHome.earlyYearsSection,
        ...pEarly,
        kgCard: {
          ...defHome.earlyYearsSection.kgCard,
          ...(pEarly.kgCard || {}),
        },
        noorCard: {
          ...defHome.earlyYearsSection.noorCard,
          ...(pEarly.noorCard || {}),
        },
      },
      demoSection: { ...defHome.demoSection, ...(pHome.demoSection || {}) },
    },
    aboutPage: {
      ...DEFAULT_CMS_DATA.aboutPage,
      ...(parsed.aboutPage || {}),
    },
    coursesPage: {
      ...DEFAULT_CMS_DATA.coursesPage,
      ...(parsed.coursesPage || {}),
    },
    whyChooseUsPage: {
      ...DEFAULT_CMS_DATA.whyChooseUsPage,
      ...(parsed.whyChooseUsPage || {}),
    },
    contactPage: {
      ...DEFAULT_CMS_DATA.contactPage,
      ...(parsed.contactPage || {}),
    },
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : DEFAULT_CMS_DATA.testimonials,
  };
}

export async function getCMSData(): Promise<CMSData> {
  const kvData = await kvGet<CMSData>(CMS_KV_KEY);
  if (kvData) {
    return mergeWithDefaults(kvData);
  }

  try {
    const raw = await fs.readFile(CMS_FILE, "utf-8");
    const parsed = mergeWithDefaults(JSON.parse(raw) as Partial<CMSData>);
    memoryCmsCache = parsed;
    return parsed;
  } catch {
    if (memoryCmsCache) return memoryCmsCache;
    try {
      await ensureDataDir();
      await fs.writeFile(
        CMS_FILE,
        JSON.stringify(DEFAULT_CMS_DATA, null, 2),
        "utf-8"
      );
    } catch {
      // Read-only filesystem (e.g. Vercel without KV)
    }
    memoryCmsCache = DEFAULT_CMS_DATA;
    return DEFAULT_CMS_DATA;
  }
}

export async function saveCMSData(
  data: CMSData
): Promise<{ ok: boolean; storage: "kv" | "file" | "memory" }> {
  const updated: CMSData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  memoryCmsCache = updated;

  if (getKvConfig()) {
    const saved = await kvSet(CMS_KV_KEY, updated);
    if (saved) return { ok: true, storage: "kv" };
  }

  try {
    await ensureDataDir();
    await fs.writeFile(CMS_FILE, JSON.stringify(updated, null, 2), "utf-8");
    return { ok: true, storage: "file" };
  } catch {
    return { ok: true, storage: "memory" };
  }
}

export async function getEnquiries(): Promise<DemoEnquiry[]> {
  const kvData = await kvGet<DemoEnquiry[]>(ENQUIRIES_KV_KEY);
  if (kvData) {
    return kvData;
  }

  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw) as DemoEnquiry[];
    memoryEnquiriesCache = parsed;
    return parsed;
  } catch {
    if (memoryEnquiriesCache) return memoryEnquiriesCache;
    return [];
  }
}

export async function saveEnquiries(
  enquiries: DemoEnquiry[]
): Promise<{ ok: boolean; storage: "kv" | "file" | "memory" }> {
  memoryEnquiriesCache = enquiries;

  if (getKvConfig()) {
    const saved = await kvSet(ENQUIRIES_KV_KEY, enquiries);
    if (saved) return { ok: true, storage: "kv" };
  }

  try {
    await ensureDataDir();
    await fs.writeFile(
      ENQUIRIES_FILE,
      JSON.stringify(enquiries, null, 2),
      "utf-8"
    );
    return { ok: true, storage: "file" };
  } catch {
    return { ok: true, storage: "memory" };
  }
}

export async function addEnquiry(
  input: Omit<DemoEnquiry, "id" | "status" | "notes" | "createdAt">
): Promise<DemoEnquiry> {
  const existing = await getEnquiries();
  const newItem: DemoEnquiry = {
    ...input,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  await saveEnquiries([newItem, ...existing]);
  return newItem;
}

export function getStorageMode(): "kv" | "local-file" {
  return getKvConfig() ? "kv" : "local-file";
}
