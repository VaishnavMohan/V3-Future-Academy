import { promises as fs } from "fs";
import path from "path";
import { CMSData, DemoEnquiry, TutorApplication } from "./cms-types";
import { DEFAULT_CMS_DATA } from "./default-cms";

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms-data.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");
const TUTORS_FILE = path.join(DATA_DIR, "tutor-applications.json");

const CMS_KV_KEY = "v3_academy:cms_data";
const ENQUIRIES_KV_KEY = "v3_academy:enquiries";
const TUTORS_KV_KEY = "v3_academy:tutor_applications";

// In-memory fallback for ephemeral serverless environments without KV configured
let memoryCmsCache: CMSData | null = null;
let memoryEnquiriesCache: DemoEnquiry[] | null = null;
let memoryTutorsCache: TutorApplication[] | null = null;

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
    let parsed: unknown = JSON.parse(data.result);
    if (typeof parsed === "string") {
      try {
        parsed = JSON.parse(parsed);
      } catch {
        // leave as-is if not valid inner JSON
      }
    }
    return parsed as T;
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
        "Content-Type": "text/plain; charset=utf-8",
      },
      body: JSON.stringify(value),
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
      gradeOptions: Array.isArray(parsed.contactPage?.gradeOptions)
        ? parsed.contactPage.gradeOptions
        : DEFAULT_CMS_DATA.contactPage.gradeOptions,
      curriculumOptions: Array.isArray(parsed.contactPage?.curriculumOptions)
        ? parsed.contactPage.curriculumOptions
        : DEFAULT_CMS_DATA.contactPage.curriculumOptions,
      subjectOptions: Array.isArray(parsed.contactPage?.subjectOptions)
        ? parsed.contactPage.subjectOptions
        : DEFAULT_CMS_DATA.contactPage.subjectOptions,
      trustBadges: Array.isArray(parsed.contactPage?.trustBadges)
        ? parsed.contactPage.trustBadges
        : DEFAULT_CMS_DATA.contactPage.trustBadges,
    },
    tutorPage: {
      ...DEFAULT_CMS_DATA.tutorPage,
      ...(parsed.tutorPage || {}),
      workshopsCards: Array.isArray(parsed.tutorPage?.workshopsCards)
        ? parsed.tutorPage.workshopsCards
        : DEFAULT_CMS_DATA.tutorPage.workshopsCards,
      perks: Array.isArray(parsed.tutorPage?.perks)
        ? parsed.tutorPage.perks
        : DEFAULT_CMS_DATA.tutorPage.perks,
      subjectsList: Array.isArray(parsed.tutorPage?.subjectsList)
        ? parsed.tutorPage.subjectsList
        : DEFAULT_CMS_DATA.tutorPage.subjectsList,
      gradeLevelsList: Array.isArray(parsed.tutorPage?.gradeLevelsList)
        ? parsed.tutorPage.gradeLevelsList
        : DEFAULT_CMS_DATA.tutorPage.gradeLevelsList,
    },
    testimonials: Array.isArray(parsed.testimonials)
      ? parsed.testimonials
      : DEFAULT_CMS_DATA.testimonials,
  };
}

export async function getCMSData(): Promise<CMSData> {
  const kvData = await kvGet<CMSData>(CMS_KV_KEY);
  if (kvData && typeof kvData === "object" && !Array.isArray(kvData)) {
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
  if (Array.isArray(kvData)) {
    return kvData;
  }

  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw) as DemoEnquiry[];
    const list = Array.isArray(parsed) ? parsed : [];
    memoryEnquiriesCache = list;
    return list;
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

export async function getTutorApplications(): Promise<TutorApplication[]> {
  const kvData = await kvGet<TutorApplication[]>(TUTORS_KV_KEY);
  if (Array.isArray(kvData)) return kvData;

  try {
    const raw = await fs.readFile(TUTORS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as TutorApplication[];
    const list = Array.isArray(parsed) ? parsed : [];
    memoryTutorsCache = list;
    return list;
  } catch {
    if (memoryTutorsCache) return memoryTutorsCache;
    return [];
  }
}

export async function saveTutorApplications(
  apps: TutorApplication[]
): Promise<{ ok: boolean; storage: "kv" | "file" | "memory" }> {
  memoryTutorsCache = apps;

  if (getKvConfig()) {
    const saved = await kvSet(TUTORS_KV_KEY, apps);
    if (saved) return { ok: true, storage: "kv" };
  }

  try {
    await ensureDataDir();
    await fs.writeFile(TUTORS_FILE, JSON.stringify(apps, null, 2), "utf-8");
    return { ok: true, storage: "file" };
  } catch {
    return { ok: true, storage: "memory" };
  }
}

export async function addTutorApplication(
  input: Omit<TutorApplication, "id" | "status" | "createdAt">
): Promise<TutorApplication> {
  const existing = await getTutorApplications();
  const newItem: TutorApplication = {
    ...input,
    id: `tut_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  await saveTutorApplications([newItem, ...existing]);
  return newItem;
}
