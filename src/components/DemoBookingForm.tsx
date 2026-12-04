"use client";

import { useState } from "react";

interface DemoBookingFormProps {
  sourcePage: string;
  submitLabel?: string;
  successMessage?: string;
  helperText?: string;
  prefillGrade?: string;
  prefillSubject?: string;
}

export function DemoBookingForm({
  sourcePage,
  submitLabel = "Request Free Demo",
  successMessage = "Thank you! Your complimentary demo request is confirmed. Our academic coordinator will reach out on WhatsApp shortly.",
  helperText = "Instant confirmation via WhatsApp.",
  prefillGrade = "",
  prefillSubject = "",
}: DemoBookingFormProps) {
  const [studentName, setStudentName] = useState("");
  const [gradeSyllabus, setGradeSyllabus] = useState(prefillGrade);
  const [subject, setSubject] = useState(prefillSubject);
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    setSubmitted(false);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          gradeSyllabus,
          subject,
          phone,
          preferredTime,
          sourcePage,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit your enquiry. Please try again.");
      } else {
        setSubmitted(true);
        setStudentName("");
        setPhone("");
        setPreferredTime("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Student Name
          </span>
          <input
            type="text"
            name="studentName"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
            className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Grade &amp; Syllabus
          </span>
          <select
            name="gradeSyllabus"
            required
            value={gradeSyllabus}
            onChange={(e) => setGradeSyllabus(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          >
            <option value="">Select grade or program</option>
            <option value="V3 Bloom (Online KG School)">
              V3 Bloom · Online KG School (Ages 3.5–6)
            </option>
            <option value="V3 Noor (Quran Classes)">
              V3 Noor · 1-to-1 Quran &amp; Tajweed Classes
            </option>
            <option value="Primary (Grades 1-5)">
              Primary (Grades 1–5) · CBSE / ICSE / State
            </option>
            <option value="High School (Grades 6-10)">
              High School (Grades 6–10) · CBSE / ICSE / State
            </option>
            <option value="Higher Secondary (Grades 11-12)">
              Higher Secondary (Grades 11–12) · Science / Commerce
            </option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Subject(s)
          </span>
          <input
            type="text"
            name="subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Mathematics & Science"
            className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Phone / WhatsApp Number
          </span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
            >
              call
            </span>
            <input
              type="tel"
              name="phone"
              inputMode="numeric"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>
        </label>
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-label text-label-md text-on-surface">
          Preferred Demo Timing
        </span>
        <select
          name="preferredTime"
          required
          value={preferredTime}
          onChange={(e) => setPreferredTime(e.target.value)}
          className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        >
          <option value="">Choose a convenient window</option>
          <option value="Morning">Morning (9:00 AM – 12:00 PM IST)</option>
          <option value="Afternoon">Afternoon (3:00 PM – 6:00 PM IST)</option>
          <option value="Evening">Evening (6:00 PM – 8:30 PM IST)</option>
          <option value="Weekend">Weekend Slot (Saturday / Sunday)</option>
        </select>
      </label>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-secondary disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          <span>{submitting ? "Submitting..." : submitLabel}</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            send
          </span>
        </button>
        <span className="font-body text-body-sm text-on-surface-variant">
          {helperText}
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-md bg-error/10 text-error p-4 border border-error/30">
          <p className="font-body text-body-md">{errorMsg}</p>
        </div>
      )}

      {submitted && (
        <div className="rounded-md bg-secondary-container text-on-secondary-container p-4 border border-mist-blue">
          <p className="font-body text-body-md">{successMessage}</p>
        </div>
      )}
    </form>
  );
}
