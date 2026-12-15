"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CarouselSlide,
  CMSData,
  CourseLevel,
  DemoEnquiry,
  TestimonialItem,
  TutorApplication,
} from "@/lib/cms-types";
import { AnalyticsTab } from "./AnalyticsTab";
import { ImageField } from "./ImageField";

interface AdminDashboardClientProps {
  initialCms: CMSData;
  initialEnquiries: DemoEnquiry[];
  initialTutors: TutorApplication[];
  storageMode: "kv" | "local-file";
}

type TabKey =
  | "analytics"
  | "enquiries"
  | "tutors"
  | "site"
  | "home"
  | "about"
  | "courses"
  | "why"
  | "teachPage"
  | "contact"
  | "testimonials";

function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-label text-label-sm text-on-surface-variant">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-label text-label-sm text-on-surface-variant">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
      />
    </label>
  );
}

function CommaListField({
  label,
  items,
  onChange,
  rows = 3,
}: {
  label: string;
  items: string[];
  onChange: (nextItems: string[]) => void;
  rows?: number;
}) {
  const [draft, setDraft] = useState(items.join(", "));
  const [focused, setFocused] = useState(false);

  return (
    <label className="flex flex-col gap-1">
      <span className="font-label text-label-sm text-on-surface-variant">
        {label}
      </span>
      <textarea
        rows={rows}
        value={focused ? draft : items.join(", ")}
        onFocus={() => {
          setDraft(items.join(", "));
          setFocused(true);
        }}
        onBlur={() => setFocused(false)}
        onChange={(e) => {
          const v = e.target.value;
          setDraft(v);
          onChange(
            v
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean)
          );
        }}
        className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
      />
    </label>
  );
}

export function AdminDashboardClient({
  initialCms,
  initialEnquiries,
  initialTutors,
  storageMode,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("enquiries");
  const [cms, setCms] = useState<CMSData>(initialCms);
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(initialEnquiries);
  const [tutors, setTutors] = useState<TutorApplication[]>(initialTutors);
  const [saving, setSaving] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    JSON.stringify(initialCms)
  );
  const hasUnsavedChanges = JSON.stringify(cms) !== savedSnapshot;
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  async function persistCms(nextCms: CMSData, successMsg: string) {
    setCms(nextCms);
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextCms),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        storage?: string;
        error?: string;
      };
      if (!res.ok) {
        showToast("err", data.error || "Failed to save changes.");
      } else {
        setSavedSnapshot(JSON.stringify(nextCms));
        showToast("ok", `${successMsg} (${data.storage || "saved"})`);
        router.refresh();
      }
    } catch {
      showToast("err", "Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  function focusNewItem(domId: string, toastMsg: string) {
    setNewlyAddedId(domId);
    showToast("ok", toastMsg);
    setTimeout(() => {
      const el = document.getElementById(domId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        const input = el.querySelector("input, textarea") as HTMLElement | null;
        if (input) input.focus({ preventScroll: true });
      }
    }, 80);
    setTimeout(() => {
      setNewlyAddedId((curr) => (curr === domId ? null : curr));
    }, 2800);
  }

  // Enquiries filters
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  function showToast(type: "ok" | "err", msg: string) {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4500);
  }

  async function handleSaveAll() {
    await persistCms(cms, "All website changes saved");
  }

  async function handleResetDefaults() {
    setSaving(true);
    setConfirmReset(false);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json()) as { ok?: boolean; data?: CMSData };
      if (res.ok && data.data) {
        setCms(data.data);
        setSavedSnapshot(JSON.stringify(data.data));
        showToast("ok", "Restored default content.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleEnquiryStatus(
    id: string,
    status: DemoEnquiry["status"]
  ) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      showToast("ok", "Enquiry status updated.");
    }
  }

  async function handleDeleteEnquiry(id: string) {
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setConfirmDeleteId(null);
      showToast("ok", "Enquiry deleted.");
    }
  }

  function exportCsv() {
    const headers = [
      "Student Name",
      "Parent/Guardian",
      "Age",
      "Grade/Class",
      "Curriculum",
      "Subject",
      "WhatsApp",
      "Preferred Time",
      "Source Page",
      "Status",
      "Created At",
    ];
    const rows = enquiries.map((e) =>
      [
        e.studentName,
        e.parentName || "",
        e.studentAge || "",
        e.gradeSyllabus,
        e.curriculum || "",
        e.subject,
        e.phone,
        e.preferredTime,
        e.sourcePage,
        e.status,
        e.createdAt,
      ]
        .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `v3-demo-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "all" || e.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      e.studentName.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const tabs: Array<{ key: TabKey; label: string; icon: string }> = [
    { key: "analytics", label: "Traffic & Analytics", icon: "analytics" },
    { key: "enquiries", label: `Enquiries (${enquiries.length})`, icon: "inbox" },
    { key: "tutors", label: `Tutors (${tutors.length})`, icon: "school" },
    { key: "site", label: "Site & Contact", icon: "settings" },
    { key: "home", label: "Home Page", icon: "home" },
    { key: "about", label: "About Us", icon: "info" },
    { key: "courses", label: "Courses & Levels", icon: "menu_book" },
    { key: "why", label: "Why Choose Us", icon: "verified" },
    { key: "teachPage", label: "Teach With Us", icon: "co_present" },
    { key: "contact", label: "Contact Page", icon: "mail" },
    { key: "testimonials", label: "Testimonials", icon: "format_quote" },
  ];

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col">
      {/* Top CMS Bar */}
      <header className="sticky top-0 z-30 bg-deep-academy-navy text-on-primary border-b border-mist-blue/25 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cms.siteSettings.logoUrl || "/images/logo.png"}
              alt="Logo"
              className="w-10 h-10 object-contain rounded bg-pure-white p-0.5"
            />
            <div>
              <h1 className="font-headline text-title-lg text-on-primary">
                V3 Future Academy · Custom CMS
              </h1>
              <p className="font-mono text-label-sm text-tertiary-container">
                Storage: {storageMode === "kv" ? "Vercel KV / Upstash Redis" : "Local JSON File"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-mist-blue/40 text-on-primary font-label text-label-md hover:bg-charcoal-ink/50 transition-colors"
            >
              <span>View Live Site</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                open_in_new
              </span>
            </Link>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded bg-classic-gold text-charcoal-ink font-label text-label-md hover:bg-tertiary-container transition-colors disabled:opacity-60 cursor-pointer relative"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                save
              </span>
              <span>
                {saving
                  ? "Saving..."
                  : hasUnsavedChanges
                    ? "Save Changes *"
                    : "Save All Changes"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-charcoal-ink/60 text-primary-container font-label text-label-md hover:text-on-primary transition-colors cursor-pointer"
            >
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-charcoal-ink/60 border-t border-mist-blue/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 py-2">
            {tabs.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setTab(t.key);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={
                    active
                      ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-classic-gold text-charcoal-ink font-label text-label-md whitespace-nowrap cursor-pointer"
                      : "inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-primary-container hover:bg-deep-academy-navy font-label text-label-md whitespace-nowrap cursor-pointer"
                  }
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    {t.icon}
                  </span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div
            className={`px-5 py-3 rounded-lg shadow-xl border font-label text-label-md ${
              toast.type === "ok"
                ? "bg-deep-academy-navy text-on-primary border-classic-gold"
                : "bg-error text-on-error border-error"
            }`}
          >
            {toast.msg}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {/* TAB 0: MARKETING & TRAFFIC ANALYTICS */}
        {tab === "analytics" && (
          <AnalyticsTab totalLeadsCount={enquiries.length + tutors.length} />
        )}

        {/* TAB 1: ENQUIRIES */}
        {tab === "enquiries" && (
          <section className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-primary">
                  Student Demo Enquiries Inbox
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  View, filter, update status, and export leads captured from Home and Contact pages.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="/api/email-preview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-primary text-primary font-label text-label-md hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    mail
                  </span>
                  <span>Preview Email Template</span>
                </a>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-secondary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    download
                  </span>
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-4 flex flex-wrap items-center gap-4">
              <input
                type="text"
                placeholder="Search student name, phone, or subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[220px] rounded border border-outline-variant bg-surface-container-low px-3.5 py-2 font-body text-body-md focus:border-primary focus:outline-none"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-low px-3.5 py-2 font-body text-body-md focus:border-primary focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="scheduled">Demo Scheduled</option>
                <option value="enrolled">Enrolled</option>
              </select>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-surface rounded-xl border border-outline-variant p-10 text-center">
                <p className="font-body text-body-lg text-on-surface-variant">
                  No demo enquiries match your filter yet. Submit a test enquiry on the Home or Contact page to see it here!
                </p>
              </div>
            ) : (
              <div className="bg-surface rounded-xl border border-outline-variant overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant">
                      <th className="p-4 font-label text-label-md text-primary">Student</th>
                      <th className="p-4 font-label text-label-md text-primary">Grade &amp; Subject</th>
                      <th className="p-4 font-label text-label-md text-primary">Phone / WhatsApp</th>
                      <th className="p-4 font-label text-label-md text-primary">Timing &amp; Source</th>
                      <th className="p-4 font-label text-label-md text-primary">Status</th>
                      <th className="p-4 font-label text-label-md text-primary">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {filteredEnquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td className="p-4">
                          <p className="font-title text-title-md text-primary">
                            {enq.studentName}
                            {enq.studentAge ? ` (${enq.studentAge} yrs)` : ""}
                          </p>
                          {enq.parentName && (
                            <p className="font-body text-body-sm text-on-surface-variant">
                              Parent: {enq.parentName}
                            </p>
                          )}
                          <p
                            suppressHydrationWarning
                            className="font-mono text-body-sm text-on-surface-variant"
                          >
                            {new Intl.DateTimeFormat("en-IN", {
                              dateStyle: "medium",
                              timeStyle: "short",
                              timeZone: "Asia/Kolkata",
                            }).format(new Date(enq.createdAt))}
                          </p>
                        </td>
                        <td className="p-4">
                          <p className="font-body text-body-md text-on-surface">
                            {enq.gradeSyllabus}
                            {enq.curriculum ? ` · ${enq.curriculum}` : ""}
                          </p>
                          <p className="font-body text-body-sm text-secondary">{enq.subject}</p>
                        </td>
                        <td className="p-4 font-mono text-mono-md text-primary">
                          {enq.phone}
                        </td>
                        <td className="p-4">
                          <p className="font-body text-body-md text-on-surface">{enq.preferredTime}</p>
                          <p className="font-label text-label-sm text-on-surface-variant">
                            via {enq.sourcePage}
                          </p>
                        </td>
                        <td className="p-4">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleEnquiryStatus(
                                enq.id,
                                e.target.value as DemoEnquiry["status"]
                              )
                            }
                            className="rounded border border-outline-variant bg-surface-container-low px-2.5 py-1.5 font-label text-label-sm text-primary"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="scheduled">Demo Scheduled</option>
                            <option value="enrolled">Enrolled</option>
                          </select>
                        </td>
                        <td className="p-4">
                          {confirmDeleteId === enq.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeleteEnquiry(enq.id)}
                                className="px-2.5 py-1 rounded bg-error text-on-error font-label text-label-sm cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-on-surface-variant font-label text-label-sm hover:underline cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(enq.id)}
                              className="text-error hover:underline font-label text-label-sm cursor-pointer"
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: TUTOR APPLICATIONS */}
        {tab === "tutors" && (
          <section className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-headline text-headline-md text-primary">
                  Tutor Applications Inbox
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Review applicants, download CVs/Resumes, and track interview status.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const headers = [
                    "Full Name",
                    "WhatsApp",
                    "Email",
                    "Location",
                    "Qualification",
                    "Subjects",
                    "Grades",
                    "Experience",
                    "Online Exp",
                    "Availability",
                    "Expected Fee",
                    "Status",
                  ];
                  const rows = tutors.map((t) =>
                    [
                      t.fullName,
                      t.whatsappNumber,
                      t.email,
                      t.currentLocation,
                      t.qualification,
                      [...t.subjects, t.otherSubject].filter(Boolean).join("; "),
                      t.gradeLevels.join("; "),
                      t.yearsExperience,
                      t.onlineExperience,
                      t.availability,
                      t.expectedHourlyFee,
                      t.status,
                    ]
                      .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
                      .join(",")
                  );
                  const csv = [headers.join(","), ...rows].join("\n");
                  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `v3-tutor-applications-${new Date().toISOString().slice(0, 10)}.csv`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-secondary cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  download
                </span>
                <span>Export Tutors CSV</span>
              </button>
            </div>

            {tutors.length === 0 ? (
              <div className="bg-surface rounded-xl border border-outline-variant p-10 text-center">
                <p className="font-body text-body-lg text-on-surface-variant">
                  No tutor applications yet. Share /teach-with-us with prospective tutors!
                </p>
              </div>
            ) : (
              <div className="bg-surface rounded-xl border border-outline-variant overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant">
                      <th className="p-4 font-label text-label-md text-primary">Candidate</th>
                      <th className="p-4 font-label text-label-md text-primary">Subjects &amp; Grades</th>
                      <th className="p-4 font-label text-label-md text-primary">Experience &amp; Fee</th>
                      <th className="p-4 font-label text-label-md text-primary">CV / Resume</th>
                      <th className="p-4 font-label text-label-md text-primary">Status</th>
                      <th className="p-4 font-label text-label-md text-primary">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {tutors.map((t) => (
                      <tr key={t.id}>
                        <td className="p-4">
                          <p className="font-title text-title-md text-primary">{t.fullName}</p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {t.qualification} · {t.currentLocation}
                          </p>
                          <p className="font-mono text-body-sm text-secondary mt-0.5">
                            {t.whatsappNumber} · {t.email}
                          </p>
                        </td>
                        <td className="p-4">
                          <p className="font-body text-body-sm text-on-surface">
                            {[...t.subjects, t.otherSubject].filter(Boolean).join(", ")}
                          </p>
                          <p className="font-label text-label-sm text-tertiary mt-1">
                            {t.gradeLevels.join(", ")}
                          </p>
                        </td>
                        <td className="p-4">
                          <p className="font-body text-body-sm text-on-surface">
                            {t.yearsExperience} (Online: {t.onlineExperience})
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {t.availability} · {t.expectedHourlyFee}
                          </p>
                        </td>
                        <td className="p-4">
                          <a
                            href={t.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download={t.resumeName || "resume"}
                            className="inline-flex items-center gap-1 text-primary hover:underline font-label text-label-sm"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              description
                            </span>
                            <span>{t.resumeName || "View CV"}</span>
                          </a>
                        </td>
                        <td className="p-4">
                          <select
                            value={t.status}
                            onChange={async (e) => {
                              const nextStatus = e.target.value as TutorApplication["status"];
                              const res = await fetch(`/api/tutor-applications/${t.id}`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ status: nextStatus }),
                              });
                              if (res.ok) {
                                setTutors((prev) =>
                                  prev.map((item) =>
                                    item.id === t.id ? { ...item, status: nextStatus } : item
                                  )
                                );
                                showToast("ok", "Tutor status updated.");
                              }
                            }}
                            className="rounded border border-outline-variant bg-surface-container-low px-2.5 py-1.5 font-label text-label-sm text-primary"
                          >
                            <option value="new">New</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="demo_scheduled">Demo Scheduled</option>
                            <option value="hired">Hired</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="p-4">
                          {confirmDeleteId === t.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={async () => {
                                  const res = await fetch(`/api/tutor-applications/${t.id}`, {
                                    method: "DELETE",
                                  });
                                  if (res.ok) {
                                    setTutors((prev) => prev.filter((item) => item.id !== t.id));
                                    setConfirmDeleteId(null);
                                    showToast("ok", "Application deleted.");
                                  }
                                }}
                                className="px-2.5 py-1 rounded bg-error text-on-error font-label text-label-sm cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-on-surface-variant font-label text-label-sm hover:underline cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(t.id)}
                              className="text-error hover:underline font-label text-label-sm cursor-pointer"
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: SITE SETTINGS */}
        {tab === "site" && (
          <section className="flex flex-col gap-6">
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                Brand, Header &amp; Logo
              </h2>
              <ImageField
                label="Academy Crest Logo"
                value={cms.siteSettings.logoUrl}
                onChange={(url) =>
                  setCms({
                    ...cms,
                    siteSettings: { ...cms.siteSettings, logoUrl: url },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Brand Name"
                  value={cms.siteSettings.brandName}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, brandName: v },
                    })
                  }
                />
                <TextField
                  label="Tagline"
                  value={cms.siteSettings.tagline}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, tagline: v },
                    })
                  }
                />
                <TextField
                  label="Top Utility Announcement Banner"
                  value={cms.siteSettings.utilityBannerText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, utilityBannerText: v },
                    })
                  }
                />
                <TextField
                  label="Top Utility CTA Text"
                  value={cms.siteSettings.utilityCtaText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, utilityCtaText: v },
                    })
                  }
                />
                <TextField
                  label="Header Button Text"
                  value={cms.siteSettings.headerCtaText || "Book a Free Demo"}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, headerCtaText: v },
                    })
                  }
                />
              </div>
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                Official Contact, WhatsApp &amp; Social Links
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Display Phone Number (Primary)"
                  value={cms.siteSettings.phone}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, phone: v },
                    })
                  }
                />
                <TextField
                  label="Secondary Phone Number (Optional)"
                  value={cms.siteSettings.secondaryPhone || ""}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, secondaryPhone: v },
                    })
                  }
                />
                <TextField
                  label="WhatsApp Number (digits with country code, e.g. 96565910346)"
                  value={cms.siteSettings.whatsappNumber}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, whatsappNumber: v },
                    })
                  }
                />
                <TextField
                  label="WhatsApp Pre-Filled Message Template"
                  value={cms.siteSettings.whatsappGreetingText || ""}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: {
                        ...cms.siteSettings,
                        whatsappGreetingText: v,
                      },
                    })
                  }
                />
                <TextField
                  label="Admissions Email"
                  value={cms.siteSettings.email}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, email: v },
                    })
                  }
                />
                <TextField
                  label="Operating Hours"
                  value={cms.siteSettings.operatingHours}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, operatingHours: v },
                    })
                  }
                />
                <TextField
                  label="Instagram URL"
                  value={cms.siteSettings.socialLinks.instagram}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: {
                        ...cms.siteSettings,
                        socialLinks: {
                          ...cms.siteSettings.socialLinks,
                          instagram: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="YouTube URL"
                  value={cms.siteSettings.socialLinks.youtube}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: {
                        ...cms.siteSettings,
                        socialLinks: {
                          ...cms.siteSettings.socialLinks,
                          youtube: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="LinkedIn URL"
                  value={cms.siteSettings.socialLinks.linkedin}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: {
                        ...cms.siteSettings,
                        socialLinks: {
                          ...cms.siteSettings.socialLinks,
                          linkedin: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Footer Copyright Text"
                  value={cms.siteSettings.copyrightText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      siteSettings: { ...cms.siteSettings, copyrightText: v },
                    })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              {confirmReset ? (
                <>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="px-4 py-2 rounded bg-error text-on-error font-label text-label-md cursor-pointer"
                  >
                    Confirm Reset All Content
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-4 py-2 rounded border border-outline-variant text-on-surface font-label text-label-md cursor-pointer"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="px-4 py-2 rounded border border-error text-error font-label text-label-md hover:bg-error/10 cursor-pointer"
                >
                  Reset All Content to Factory Defaults
                </button>
              )}
            </div>
          </section>
        )}

        {/* TAB 3: HOME PAGE */}
        {tab === "home" && (
          <section className="flex flex-col gap-6">
            {/* Hero */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                1. Home Hero Banner &amp; Image
              </h2>
              <ImageField
                label="Hero Right-Side Featured Image"
                value={cms.homePage.hero.heroImageUrl}
                onChange={(url) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      hero: { ...cms.homePage.hero, heroImageUrl: url },
                    },
                  })
                }
                altValue={cms.homePage.hero.heroImageAlt}
                onAltChange={(alt) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      hero: { ...cms.homePage.hero, heroImageAlt: alt },
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                  label="Badge Text"
                  value={cms.homePage.hero.badgeText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, badgeText: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Headline Prefix"
                  value={cms.homePage.hero.headlinePrefix}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, headlinePrefix: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Headline Italic Gold Highlight"
                  value={cms.homePage.hero.headlineHighlight}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, headlineHighlight: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Headline Suffix"
                  value={cms.homePage.hero.headlineSuffix}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, headlineSuffix: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Primary CTA Button"
                  value={cms.homePage.hero.primaryCtaText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, primaryCtaText: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Secondary CTA Button"
                  value={cms.homePage.hero.secondaryCtaText}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, secondaryCtaText: v },
                      },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Hero Subheadline"
                value={cms.homePage.hero.subheadline}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      hero: { ...cms.homePage.hero, subheadline: v },
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Floating Card Title"
                  value={cms.homePage.hero.floatingCardTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, floatingCardTitle: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Floating Card Subtitle"
                  value={cms.homePage.hero.floatingCardSubtitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        hero: { ...cms.homePage.hero, floatingCardSubtitle: v },
                      },
                    })
                  }
                />
              </div>
            </div>

            {/* Difference Bento */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                2. The V3 Difference (Bento Section &amp; Mentor Image)
              </h2>
              <ImageField
                label="Mentor Card Image"
                value={cms.homePage.difference.tallCardImageUrl}
                onChange={(url) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      difference: {
                        ...cms.homePage.difference,
                        tallCardImageUrl: url,
                      },
                    },
                  })
                }
                altValue={cms.homePage.difference.tallCardImageAlt}
                onAltChange={(alt) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      difference: {
                        ...cms.homePage.difference,
                        tallCardImageAlt: alt,
                      },
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Section Title"
                  value={cms.homePage.difference.title}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        difference: { ...cms.homePage.difference, title: v },
                      },
                    })
                  }
                />
                <TextField
                  label="Mentor Card Title"
                  value={cms.homePage.difference.tallCardTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        difference: {
                          ...cms.homePage.difference,
                          tallCardTitle: v,
                        },
                      },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Mentor Card Description"
                value={cms.homePage.difference.tallCardBody}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      difference: {
                        ...cms.homePage.difference,
                        tallCardBody: v,
                      },
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="1-to-1 Learning Card Title"
                  value={cms.homePage.difference.wideCardTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        difference: {
                          ...cms.homePage.difference,
                          wideCardTitle: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Flexible Timings Card Title"
                  value={cms.homePage.difference.timingCardTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        difference: {
                          ...cms.homePage.difference,
                          timingCardTitle: v,
                        },
                      },
                    })
                  }
                />
              </div>
            </div>

            {/* Stories Image & Demo Section */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                3. Parent Stories Image &amp; Demo Section
              </h2>
              <ImageField
                label="Parent & Student Stories Photo"
                value={cms.homePage.storiesSection.imageUrl}
                onChange={(url) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      storiesSection: {
                        ...cms.homePage.storiesSection,
                        imageUrl: url,
                      },
                    },
                  })
                }
                altValue={cms.homePage.storiesSection.imageAlt}
                onAltChange={(alt) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      storiesSection: {
                        ...cms.homePage.storiesSection,
                        imageAlt: alt,
                      },
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Demo Section Eyebrow"
                  value={cms.homePage.demoSection.eyebrow}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        demoSection: {
                          ...cms.homePage.demoSection,
                          eyebrow: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Demo Section Title"
                  value={cms.homePage.demoSection.title}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        demoSection: {
                          ...cms.homePage.demoSection,
                          title: v,
                        },
                      },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Demo Section Subtitle"
                value={cms.homePage.demoSection.subtitle}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    homePage: {
                      ...cms.homePage,
                      demoSection: {
                        ...cms.homePage.demoSection,
                        subtitle: v,
                      },
                    },
                  })
                }
              />
            </div>

            {/* 4. Featured Programs Carousel */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-headline text-headline-md text-primary">
                  4. Featured Programs Carousel (V3 Bloom, V3 Noor, School)
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    const newSlide: CarouselSlide = {
                      id: `slide-${Date.now()}`,
                      badge: "NEW PROGRAM",
                      title: "New Program Title",
                      subtitle: "Program subtitle",
                      description: "Describe the program...",
                      highlights: ["1-to-1 Live", "Flexible Timings"],
                      imageUrl: "/images/v3-bloom.jpg",
                      imageAlt: "Program banner",
                      ctaText: "Book Free Demo",
                      prefillProgram: "High School (Grades 6-10)",
                      prefillSubject: "Mathematics",
                    };
                    const nextCms: CMSData = {
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        carouselSection: {
                          ...cms.homePage.carouselSection,
                          slides: [
                            ...cms.homePage.carouselSection.slides,
                            newSlide,
                          ],
                        },
                      },
                    };
                    await persistCms(nextCms, "Carousel slide added & saved");
                    focusNewItem(
                      `cms-slide-${newSlide.id}`,
                      "Carousel slide added & saved."
                    );
                  }}
                  className="px-4 py-2 rounded bg-classic-gold text-charcoal-ink font-label text-label-md hover:bg-tertiary-container cursor-pointer"
                >
                  + Add Carousel Slide
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                  label="Carousel Eyebrow"
                  value={cms.homePage.carouselSection.eyebrow}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        carouselSection: {
                          ...cms.homePage.carouselSection,
                          eyebrow: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Carousel Section Title"
                  value={cms.homePage.carouselSection.title}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        carouselSection: {
                          ...cms.homePage.carouselSection,
                          title: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Carousel Subtitle"
                  value={cms.homePage.carouselSection.subtitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        carouselSection: {
                          ...cms.homePage.carouselSection,
                          subtitle: v,
                        },
                      },
                    })
                  }
                />
              </div>

              {cms.homePage.carouselSection.slides.map((slide, sIdx) => (
                <div
                  key={slide.id}
                  id={`cms-slide-${slide.id}`}
                  className={`p-4 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-4 transition-all ${
                    newlyAddedId === `cms-slide-${slide.id}`
                      ? "ring-2 ring-classic-gold shadow-lg"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-tertiary">
                      SLIDE #{sIdx + 1} · {slide.title}
                    </span>
                    <div className="flex items-center gap-3">
                      {sIdx > 0 && (
                        <button
                          type="button"
                          onClick={async () => {
                            const next = [...cms.homePage.carouselSection.slides];
                            [next[sIdx - 1], next[sIdx]] = [
                              next[sIdx],
                              next[sIdx - 1],
                            ];
                            await persistCms(
                              {
                                ...cms,
                                homePage: {
                                  ...cms.homePage,
                                  carouselSection: {
                                    ...cms.homePage.carouselSection,
                                    slides: next,
                                  },
                                },
                              },
                              "Carousel order saved"
                            );
                          }}
                          className="text-primary font-label text-label-sm hover:underline cursor-pointer"
                        >
                          Move Up
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          const nextCms: CMSData = {
                            ...cms,
                            homePage: {
                              ...cms.homePage,
                              carouselSection: {
                                ...cms.homePage.carouselSection,
                                slides: cms.homePage.carouselSection.slides.filter(
                                  (_, i) => i !== sIdx
                                ),
                              },
                            },
                          };
                          await persistCms(nextCms, "Carousel slide removed");
                        }}
                        className="text-error font-label text-label-sm hover:underline cursor-pointer"
                      >
                        Remove Slide
                      </button>
                    </div>
                  </div>

                  <ImageField
                    label={`Slide #${sIdx + 1} Poster / Image`}
                    value={slide.imageUrl}
                    onChange={(url) => {
                      const next = [...cms.homePage.carouselSection.slides];
                      next[sIdx] = { ...next[sIdx], imageUrl: url };
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          carouselSection: {
                            ...cms.homePage.carouselSection,
                            slides: next,
                          },
                        },
                      });
                    }}
                    altValue={slide.imageAlt}
                    onAltChange={(alt) => {
                      const next = [...cms.homePage.carouselSection.slides];
                      next[sIdx] = { ...next[sIdx], imageAlt: alt };
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          carouselSection: {
                            ...cms.homePage.carouselSection,
                            slides: next,
                          },
                        },
                      });
                    }}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <TextField
                      label="Badge"
                      value={slide.badge}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = { ...next[sIdx], badge: v };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                    <TextField
                      label="Title"
                      value={slide.title}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = { ...next[sIdx], title: v };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                    <TextField
                      label="Subtitle"
                      value={slide.subtitle}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = { ...next[sIdx], subtitle: v };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                    <TextField
                      label="CTA Button Text"
                      value={slide.ctaText}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = { ...next[sIdx], ctaText: v };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                    <TextField
                      label="Highlights (comma-separated)"
                      value={slide.highlights.join(", ")}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = {
                          ...next[sIdx],
                          highlights: v
                            .split(",")
                            .map((h) => h.trim())
                            .filter(Boolean),
                        };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                    <TextField
                      label="Pre-fill Subject on CTA Click"
                      value={slide.prefillSubject}
                      onChange={(v) => {
                        const next = [...cms.homePage.carouselSection.slides];
                        next[sIdx] = { ...next[sIdx], prefillSubject: v };
                        setCms({
                          ...cms,
                          homePage: {
                            ...cms.homePage,
                            carouselSection: {
                              ...cms.homePage.carouselSection,
                              slides: next,
                            },
                          },
                        });
                      }}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={slide.description}
                    onChange={(v) => {
                      const next = [...cms.homePage.carouselSection.slides];
                      next[sIdx] = { ...next[sIdx], description: v };
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          carouselSection: {
                            ...cms.homePage.carouselSection,
                            slides: next,
                          },
                        },
                      });
                    }}
                  />
                </div>
              ))}
            </div>

            {/* 5. V3 Bloom (Online KG School) & V3 Noor (Quran Classes) */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                5. Specialized Wings (V3 Bloom KG School &amp; V3 Noor Quran)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                  label="Section Eyebrow"
                  value={cms.homePage.earlyYearsSection.eyebrow}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        earlyYearsSection: {
                          ...cms.homePage.earlyYearsSection,
                          eyebrow: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Section Title"
                  value={cms.homePage.earlyYearsSection.title}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        earlyYearsSection: {
                          ...cms.homePage.earlyYearsSection,
                          title: v,
                        },
                      },
                    })
                  }
                />
                <TextField
                  label="Section Subtitle"
                  value={cms.homePage.earlyYearsSection.subtitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      homePage: {
                        ...cms.homePage,
                        earlyYearsSection: {
                          ...cms.homePage.earlyYearsSection,
                          subtitle: v,
                        },
                      },
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-4">
                  <h3 className="font-title text-title-md text-primary">
                    V3 Bloom · Online KG School
                  </h3>
                  <ImageField
                    label="V3 Bloom Poster"
                    value={cms.homePage.earlyYearsSection.kgCard.imageUrl}
                    onChange={(url) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              imageUrl: url,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="KG Badge"
                    value={cms.homePage.earlyYearsSection.kgCard.badge}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              badge: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="KG Title"
                    value={cms.homePage.earlyYearsSection.kgCard.title}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              title: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="KG Subtitle (Ages)"
                    value={cms.homePage.earlyYearsSection.kgCard.subtitle}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              subtitle: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="KG Session Format"
                    value={cms.homePage.earlyYearsSection.kgCard.sessionFormat}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              sessionFormat: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextAreaField
                    label="KG Description"
                    value={cms.homePage.earlyYearsSection.kgCard.description}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            kgCard: {
                              ...cms.homePage.earlyYearsSection.kgCard,
                              description: v,
                            },
                          },
                        },
                      })
                    }
                  />
                </div>

                <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-4">
                  <h3 className="font-title text-title-md text-primary">
                    V3 Noor · Quran Classes
                  </h3>
                  <ImageField
                    label="V3 Noor Poster"
                    value={cms.homePage.earlyYearsSection.noorCard.imageUrl}
                    onChange={(url) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              imageUrl: url,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="Noor Badge"
                    value={cms.homePage.earlyYearsSection.noorCard.badge}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              badge: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="Noor Title"
                    value={cms.homePage.earlyYearsSection.noorCard.title}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              title: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="Noor Subtitle"
                    value={cms.homePage.earlyYearsSection.noorCard.subtitle}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              subtitle: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextField
                    label="Noor Session Format"
                    value={cms.homePage.earlyYearsSection.noorCard.sessionFormat}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              sessionFormat: v,
                            },
                          },
                        },
                      })
                    }
                  />
                  <TextAreaField
                    label="Noor Description"
                    value={cms.homePage.earlyYearsSection.noorCard.description}
                    onChange={(v) =>
                      setCms({
                        ...cms,
                        homePage: {
                          ...cms.homePage,
                          earlyYearsSection: {
                            ...cms.homePage.earlyYearsSection,
                            noorCard: {
                              ...cms.homePage.earlyYearsSection.noorCard,
                              description: v,
                            },
                          },
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: ABOUT US */}
        {tab === "about" && (
          <section className="flex flex-col gap-6">
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                About Us Hero &amp; Featured Image
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                  label="Eyebrow"
                  value={cms.aboutPage.eyebrow}
                  onChange={(v) =>
                    setCms({ ...cms, aboutPage: { ...cms.aboutPage, eyebrow: v } })
                  }
                />
                <TextField
                  label="Headline Prefix"
                  value={cms.aboutPage.headlinePrefix}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      aboutPage: { ...cms.aboutPage, headlinePrefix: v },
                    })
                  }
                />
                <TextField
                  label="Headline Highlight"
                  value={cms.aboutPage.headlineHighlight}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      aboutPage: { ...cms.aboutPage, headlineHighlight: v },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Subtitle"
                value={cms.aboutPage.subtitle}
                onChange={(v) =>
                  setCms({ ...cms, aboutPage: { ...cms.aboutPage, subtitle: v } })
                }
              />
              <ImageField
                label="About Us Philosophy Image"
                value={cms.aboutPage.imageUrl}
                onChange={(url) =>
                  setCms({ ...cms, aboutPage: { ...cms.aboutPage, imageUrl: url } })
                }
                altValue={cms.aboutPage.imageAlt}
                onAltChange={(alt) =>
                  setCms({ ...cms, aboutPage: { ...cms.aboutPage, imageAlt: alt } })
                }
              />
            </div>

            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-primary">
                Founding Pillars (Vision, Values, Victory)
              </h2>
              {cms.aboutPage.pillars.map((pillar, idx) => (
                <div
                  key={pillar.key}
                  className="p-4 rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-3"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <TextField
                      label="Tab Label"
                      value={pillar.label}
                      onChange={(v) => {
                        const next = [...cms.aboutPage.pillars];
                        next[idx] = { ...next[idx], label: v };
                        setCms({
                          ...cms,
                          aboutPage: { ...cms.aboutPage, pillars: next },
                        });
                      }}
                    />
                    <TextField
                      label="Heading"
                      value={pillar.title}
                      onChange={(v) => {
                        const next = [...cms.aboutPage.pillars];
                        next[idx] = { ...next[idx], title: v };
                        setCms({
                          ...cms,
                          aboutPage: { ...cms.aboutPage, pillars: next },
                        });
                      }}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={pillar.body}
                    onChange={(v) => {
                      const next = [...cms.aboutPage.pillars];
                      next[idx] = { ...next[idx], body: v };
                      setCms({
                        ...cms,
                        aboutPage: { ...cms.aboutPage, pillars: next },
                      });
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 5: COURSES & LEVELS */}
        {tab === "courses" && (
          <section className="flex flex-col gap-6">
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-primary">
                  Courses, Grade Levels &amp; Subjects
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    const newLevel: CourseLevel = {
                      id: `level-${Date.now()}`,
                      filterKey: "custom",
                      gradeRange: "GRADES 1–12",
                      shortSubtitle: "Custom Track",
                      icon: "school",
                      title: "New Academic Level",
                      description: "Describe this course level...",
                      subjects: [
                        { title: "New Subject", detail: "Subject overview" },
                      ],
                      ctaText: "Book Demo",
                    };
                    const nextCms: CMSData = {
                      ...cms,
                      coursesPage: {
                        ...cms.coursesPage,
                        levels: [...cms.coursesPage.levels, newLevel],
                      },
                    };
                    await persistCms(nextCms, "Grade level added & saved");
                    focusNewItem(
                      `cms-level-${newLevel.id}`,
                      "Grade level added & saved."
                    );
                  }}
                  className="px-4 py-2 rounded bg-classic-gold text-charcoal-ink font-label text-label-md hover:bg-tertiary-container cursor-pointer"
                >
                  + Add Grade Level
                </button>
              </div>
              <TextField
                label="Page Subtitle"
                value={cms.coursesPage.subtitle}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    coursesPage: { ...cms.coursesPage, subtitle: v },
                  })
                }
              />
            </div>

            {cms.coursesPage.levels.map((lvl, lIdx) => (
              <div
                key={lvl.id}
                id={`cms-level-${lvl.id}`}
                className={`bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-4 transition-all ${
                  newlyAddedId === `cms-level-${lvl.id}`
                    ? "ring-2 ring-classic-gold shadow-lg"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                  <h3 className="font-title text-title-lg text-primary">
                    {lvl.title} ({lvl.gradeRange})
                  </h3>
                  <button
                    type="button"
                    onClick={async () => {
                      const next = cms.coursesPage.levels.filter(
                        (_, i) => i !== lIdx
                      );
                      await persistCms(
                        {
                          ...cms,
                          coursesPage: { ...cms.coursesPage, levels: next },
                        },
                        "Grade level removed"
                      );
                    }}
                    className="text-error font-label text-label-sm hover:underline cursor-pointer"
                  >
                    Remove Level
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <TextField
                    label="Level Title"
                    value={lvl.title}
                    onChange={(v) => {
                      const next = [...cms.coursesPage.levels];
                      next[lIdx] = { ...next[lIdx], title: v };
                      setCms({
                        ...cms,
                        coursesPage: { ...cms.coursesPage, levels: next },
                      });
                    }}
                  />
                  <TextField
                    label="Grade Range"
                    value={lvl.gradeRange}
                    onChange={(v) => {
                      const next = [...cms.coursesPage.levels];
                      next[lIdx] = { ...next[lIdx], gradeRange: v };
                      setCms({
                        ...cms,
                        coursesPage: { ...cms.coursesPage, levels: next },
                      });
                    }}
                  />
                  <TextField
                    label="CTA Button Text"
                    value={lvl.ctaText}
                    onChange={(v) => {
                      const next = [...cms.coursesPage.levels];
                      next[lIdx] = { ...next[lIdx], ctaText: v };
                      setCms({
                        ...cms,
                        coursesPage: { ...cms.coursesPage, levels: next },
                      });
                    }}
                  />
                </div>
                <TextAreaField
                  label="Level Description"
                  value={lvl.description}
                  onChange={(v) => {
                    const next = [...cms.coursesPage.levels];
                    next[lIdx] = { ...next[lIdx], description: v };
                    setCms({
                      ...cms,
                      coursesPage: { ...cms.coursesPage, levels: next },
                    });
                  }}
                />

                <div className="flex flex-col gap-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-secondary">
                      Subjects in {lvl.title}
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        const next = [...cms.coursesPage.levels];
                        const newSubIdx = next[lIdx].subjects.length;
                        next[lIdx] = {
                          ...next[lIdx],
                          subjects: [
                            ...next[lIdx].subjects,
                            { title: "New Subject", detail: "Topics covered" },
                          ],
                        };
                        await persistCms(
                          {
                            ...cms,
                            coursesPage: { ...cms.coursesPage, levels: next },
                          },
                          "Subject added & saved"
                        );
                        focusNewItem(
                          `cms-subject-${lvl.id}-${newSubIdx}`,
                          `Subject added to ${lvl.title}.`
                        );
                      }}
                      className="text-primary font-label text-label-sm hover:underline cursor-pointer"
                    >
                      + Add Subject
                    </button>
                  </div>

                  {lvl.subjects.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      id={`cms-subject-${lvl.id}-${sIdx}`}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-surface-container-low p-3 rounded border border-outline-variant transition-all ${
                        newlyAddedId === `cms-subject-${lvl.id}-${sIdx}`
                          ? "ring-2 ring-classic-gold shadow-md"
                          : ""
                      }`}
                    >
                      <div className="md:col-span-4">
                        <TextField
                          label="Subject Name"
                          value={sub.title}
                          onChange={(v) => {
                            const next = [...cms.coursesPage.levels];
                            const subs = [...next[lIdx].subjects];
                            subs[sIdx] = { ...subs[sIdx], title: v };
                            next[lIdx] = { ...next[lIdx], subjects: subs };
                            setCms({
                              ...cms,
                              coursesPage: { ...cms.coursesPage, levels: next },
                            });
                          }}
                        />
                      </div>
                      <div className="md:col-span-7">
                        <TextField
                          label="Subject Detail"
                          value={sub.detail}
                          onChange={(v) => {
                            const next = [...cms.coursesPage.levels];
                            const subs = [...next[lIdx].subjects];
                            subs[sIdx] = { ...subs[sIdx], detail: v };
                            next[lIdx] = { ...next[lIdx], subjects: subs };
                            setCms({
                              ...cms,
                              coursesPage: { ...cms.coursesPage, levels: next },
                            });
                          }}
                        />
                      </div>
                      <div className="md:col-span-1">
                        <button
                          type="button"
                          onClick={async () => {
                            const next = [...cms.coursesPage.levels];
                            next[lIdx] = {
                              ...next[lIdx],
                              subjects: next[lIdx].subjects.filter(
                                (_, i) => i !== sIdx
                              ),
                            };
                            await persistCms(
                              {
                                ...cms,
                                coursesPage: { ...cms.coursesPage, levels: next },
                              },
                              "Subject removed"
                            );
                          }}
                          className="text-error font-label text-label-sm py-2 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* TAB 6: WHY CHOOSE US */}
        {tab === "why" && (
          <section className="flex flex-col gap-6">
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-primary">
                Why Choose Us Page Content
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Headline Prefix"
                  value={cms.whyChooseUsPage.headlinePrefix}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      whyChooseUsPage: {
                        ...cms.whyChooseUsPage,
                        headlinePrefix: v,
                      },
                    })
                  }
                />
                <TextField
                  label="Headline Highlight"
                  value={cms.whyChooseUsPage.headlineHighlight}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      whyChooseUsPage: {
                        ...cms.whyChooseUsPage,
                        headlineHighlight: v,
                      },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Subtitle"
                value={cms.whyChooseUsPage.subtitle}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    whyChooseUsPage: { ...cms.whyChooseUsPage, subtitle: v },
                  })
                }
              />
              <TextAreaField
                label="Sample Report Mentor Summary"
                value={cms.whyChooseUsPage.reportCard.mentorSummary}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    whyChooseUsPage: {
                      ...cms.whyChooseUsPage,
                      reportCard: {
                        ...cms.whyChooseUsPage.reportCard,
                        mentorSummary: v,
                      },
                    },
                  })
                }
              />
            </div>
          </section>
        )}

        {/* TAB: TEACH WITH US PAGE */}
        {tab === "teachPage" && (
          <section className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-primary">
              Teach With Us (Tutor Registration Page) Copy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <TextField
                label="Hero Eyebrow"
                value={cms.tutorPage.eyebrow}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, eyebrow: v },
                  })
                }
              />
              <TextField
                label="Headline Prefix"
                value={cms.tutorPage.headlinePrefix}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, headlinePrefix: v },
                  })
                }
              />
              <TextField
                label="Headline Highlight"
                value={cms.tutorPage.headlineHighlight}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, headlineHighlight: v },
                  })
                }
              />
            </div>
            <TextAreaField
              label="Hero Subtitle"
              value={cms.tutorPage.subtitle}
              onChange={(v) =>
                setCms({
                  ...cms,
                  tutorPage: { ...cms.tutorPage, subtitle: v },
                })
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Subjects List (comma-separated)"
                value={(cms.tutorPage?.subjectsList || []).join(", ")}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: {
                      ...cms.tutorPage,
                      subjectsList: v
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />
              <TextField
                label="Grade Levels List (comma-separated)"
                value={(cms.tutorPage?.gradeLevelsList || []).join(", ")}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: {
                      ...cms.tutorPage,
                      gradeLevelsList: v
                        .split(",")
                        .map((g) => g.trim())
                        .filter(Boolean),
                    },
                  })
                }
              />
              <TextField
                label="Submit Button Text"
                value={cms.tutorPage.formSubmitText}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, formSubmitText: v },
                  })
                }
              />
              <TextField
                label="Form Success Message"
                value={cms.tutorPage.formSuccessText}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, formSuccessText: v },
                  })
                }
              />
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-4">
              <h3 className="font-title text-title-md text-primary">
                Workshops &amp; V3 Tutor Connect Section
              </h3>
              <ImageField
                label="Workshops & Teacher Training Image"
                value={cms.tutorPage.workshopsImageUrl}
                onChange={(url) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, workshopsImageUrl: url },
                  })
                }
                altValue={cms.tutorPage.workshopsImageAlt}
                onAltChange={(alt) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, workshopsImageAlt: alt },
                  })
                }
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  label="Workshops Title"
                  value={cms.tutorPage.workshopsTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      tutorPage: { ...cms.tutorPage, workshopsTitle: v },
                    })
                  }
                />
                <TextField
                  label="Community Banner Title"
                  value={cms.tutorPage.communityTitle}
                  onChange={(v) =>
                    setCms({
                      ...cms,
                      tutorPage: { ...cms.tutorPage, communityTitle: v },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Workshops Subtitle"
                value={cms.tutorPage.workshopsSubtitle}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, workshopsSubtitle: v },
                  })
                }
              />
              <TextAreaField
                label="Community Banner Description"
                value={cms.tutorPage.communityBody}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    tutorPage: { ...cms.tutorPage, communityBody: v },
                  })
                }
              />
            </div>
          </section>
        )}

        {/* TAB 7: CONTACT PAGE */}
        {tab === "contact" && (
          <section className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-primary">
              Contact &amp; Demo Enquiry Page Copy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Eyebrow"
                value={cms.contactPage.eyebrow}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    contactPage: { ...cms.contactPage, eyebrow: v },
                  })
                }
              />
              <TextField
                label="Page Title"
                value={cms.contactPage.title}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    contactPage: { ...cms.contactPage, title: v },
                  })
                }
              />
            </div>
            <TextAreaField
              label="Page Subtitle"
              value={cms.contactPage.subtitle}
              onChange={(v) =>
                setCms({
                  ...cms,
                  contactPage: { ...cms.contactPage, subtitle: v },
                })
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Submit Button Label"
                value={cms.contactPage.formSubmitText}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    contactPage: { ...cms.contactPage, formSubmitText: v },
                  })
                }
              />
              <TextField
                label="Form Success Message"
                value={cms.contactPage.formSuccessText}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    contactPage: { ...cms.contactPage, formSuccessText: v },
                  })
                }
              />
              <TextField
                label="Note Below Submit Button"
                value={cms.contactPage.formNoteText}
                onChange={(v) =>
                  setCms({
                    ...cms,
                    contactPage: { ...cms.contactPage, formNoteText: v },
                  })
                }
              />
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <div>
                <h3 className="font-headline text-title-lg text-primary">
                  Student Information Form Dropdowns (Book a Free Demo)
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Controls the Grade / Class, Curriculum, and Subject Interested In dropdowns on both the Home and Contact demo forms. Include &ldquo;Other&rdquo; to let parents type a custom value.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <CommaListField
                  label="Grade / Class Options (comma-separated)"
                  items={cms.contactPage?.gradeOptions || []}
                  onChange={(nextItems) =>
                    setCms({
                      ...cms,
                      contactPage: {
                        ...cms.contactPage,
                        gradeOptions: nextItems,
                      },
                    })
                  }
                />
                <CommaListField
                  label="Curriculum Options (comma-separated)"
                  items={cms.contactPage?.curriculumOptions || []}
                  onChange={(nextItems) =>
                    setCms({
                      ...cms,
                      contactPage: {
                        ...cms.contactPage,
                        curriculumOptions: nextItems,
                      },
                    })
                  }
                />
                <CommaListField
                  label="Subject Options (comma-separated)"
                  items={cms.contactPage?.subjectOptions || []}
                  onChange={(nextItems) =>
                    setCms({
                      ...cms,
                      contactPage: {
                        ...cms.contactPage,
                        subjectOptions: nextItems,
                      },
                    })
                  }
                />
              </div>
            </div>
          </section>
        )}

        {/* TAB 8: TESTIMONIALS */}
        {tab === "testimonials" && (
          <section className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-headline-md text-primary">
                  Student &amp; Parent Testimonials
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Add, edit, reorder, or remove stories displayed on the Home page.
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const item: TestimonialItem = {
                    id: `story-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    quote: "“Share parent or student feedback here.”",
                    author: "Parent Name",
                    role: "Parent of Grade 9 Student · City",
                    pillLabel: "Parent · Grade 9",
                  };
                  const nextCms: CMSData = {
                    ...cms,
                    testimonials: [...cms.testimonials, item],
                  };
                  await persistCms(nextCms, "Testimonial added & saved");
                  focusNewItem(
                    `cms-story-${item.id}`,
                    "Testimonial added & saved."
                  );
                }}
                className="px-4 py-2 rounded bg-classic-gold text-charcoal-ink font-label text-label-md hover:bg-tertiary-container cursor-pointer"
              >
                + Add Testimonial
              </button>
            </div>

            {cms.testimonials.map((item, idx) => (
              <div
                key={item.id || idx}
                id={`cms-story-${item.id}`}
                className={`bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-4 transition-all ${
                  newlyAddedId === `cms-story-${item.id}`
                    ? "ring-2 ring-classic-gold shadow-lg"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-md text-tertiary">
                    STORY #{idx + 1}
                  </span>
                  <div className="flex items-center gap-3">
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={async () => {
                          const next = [...cms.testimonials];
                          [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                          await persistCms(
                            { ...cms, testimonials: next },
                            "Testimonial order saved"
                          );
                        }}
                        className="text-primary font-label text-label-sm hover:underline cursor-pointer"
                      >
                        Move Up
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        const nextList = cms.testimonials.filter(
                          (_, i) => i !== idx
                        );
                        await persistCms(
                          { ...cms, testimonials: nextList },
                          "Testimonial deleted"
                        );
                      }}
                      className="text-error font-label text-label-sm hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <TextAreaField
                  label="Quote"
                  value={item.quote}
                  onChange={(v) => {
                    const next = [...cms.testimonials];
                    next[idx] = { ...next[idx], quote: v };
                    setCms({ ...cms, testimonials: next });
                  }}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <TextField
                    label="Author Name"
                    value={item.author}
                    onChange={(v) => {
                      const next = [...cms.testimonials];
                      next[idx] = { ...next[idx], author: v };
                      setCms({ ...cms, testimonials: next });
                    }}
                  />
                  <TextField
                    label="Role / Location"
                    value={item.role}
                    onChange={(v) => {
                      const next = [...cms.testimonials];
                      next[idx] = { ...next[idx], role: v };
                      setCms({ ...cms, testimonials: next });
                    }}
                  />
                  <TextField
                    label="Switcher Pill Label"
                    value={item.pillLabel}
                    onChange={(v) => {
                      const next = [...cms.testimonials];
                      next[idx] = { ...next[idx], pillLabel: v };
                      setCms({ ...cms, testimonials: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
