"use client";

import { useState } from "react";

interface DemoBookingFormProps {
  sourcePage: string;
  submitLabel?: string;
  successMessage?: string;
  noteText?: string;
  gradeOptions?: string[];
  curriculumOptions?: string[];
  subjectOptions?: string[];
  prefillGrade?: string;
  prefillSubject?: string;
}

const DEFAULT_GRADES = [
  "Kindergarten (KG)",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

const DEFAULT_CURRICULA = [
  "CBSE",
  "ICSE",
  "IGCSE / Cambridge",
  "State Board",
  "IB",
  "Other",
];

const DEFAULT_SUBJECTS = [
  "Mathematics",
  "Science",
  "Physics & Chemistry",
  "English",
  "Social Science",
  "Computer Science",
  "Accountancy & Economics",
  "All Subjects",
  "Other",
];

export function DemoBookingForm({
  sourcePage,
  submitLabel = "Submit Demo Request",
  successMessage = "Thank you for choosing V3 Future Academy. Our team will contact you shortly to confirm your demo class.",
  noteText = "Thank you for choosing V3 Future Academy. Our team will contact you shortly to confirm your demo class.",
  gradeOptions = DEFAULT_GRADES,
  curriculumOptions = DEFAULT_CURRICULA,
  subjectOptions = DEFAULT_SUBJECTS,
  prefillGrade = "",
  prefillSubject = "",
}: DemoBookingFormProps) {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const [gradeSyllabus, setGradeSyllabus] = useState(prefillGrade);
  const [curriculum, setCurriculum] = useState("");
  const [otherCurriculum, setOtherCurriculum] = useState("");
  const [subject, setSubject] = useState(prefillSubject);
  const [otherSubject, setOtherSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Ensure prefilled values are selectable even if not in default list
  const mergedGrades =
    prefillGrade && !gradeOptions.includes(prefillGrade)
      ? [prefillGrade, ...gradeOptions]
      : gradeOptions;
  const mergedSubjects =
    prefillSubject && !subjectOptions.includes(prefillSubject)
      ? [prefillSubject, ...subjectOptions]
      : subjectOptions;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    setSubmitted(false);

    try {
      const resolvedCurriculum =
        curriculum === "Other" && otherCurriculum.trim()
          ? `Other: ${otherCurriculum.trim()}`
          : curriculum;
      const resolvedSubject =
        subject === "Other" && otherSubject.trim()
          ? `Other: ${otherSubject.trim()}`
          : subject;

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          parentName,
          studentAge,
          gradeSyllabus,
          curriculum: resolvedCurriculum,
          subject: resolvedSubject,
          phone,
          preferredTime,
          sourcePage,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(
          data.error || "Could not submit your enquiry. Please try again."
        );
      } else {
        setSubmitted(true);
        setStudentName("");
        setParentName("");
        setStudentAge("");
        setCurriculum("");
        setOtherCurriculum("");
        setOtherSubject("");
        setPhone("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Section 1: Student Information */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md shadow-sm">
            <span
              className="material-symbols-outlined text-body-md text-tertiary-container"
              aria-hidden="true"
            >
              groups
            </span>
            <span>Student Information</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Student&apos;s Full Name <span className="text-error">*</span>
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
              >
                person
              </span>
              <input
                type="text"
                name="studentName"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student's name"
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Parent&apos;s / Guardian&apos;s Name{" "}
              <span className="text-error">*</span>
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
              >
                person
              </span>
              <input
                type="text"
                name="parentName"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Enter parent's name"
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Student&apos;s Age
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
              >
                calendar_today
              </span>
              <input
                type="text"
                name="studentAge"
                value={studentAge}
                onChange={(e) => setStudentAge(e.target.value)}
                placeholder="Enter age"
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Grade / Class <span className="text-error">*</span>
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
              >
                school
              </span>
              <select
                name="gradeSyllabus"
                required
                value={gradeSyllabus}
                onChange={(e) => setGradeSyllabus(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                <option value="">Select Grade</option>
                {mergedGrades.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <div className="flex flex-col gap-2">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Curriculum <span className="text-error">*</span>
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
                >
                  menu_book
                </span>
                <select
                  name="curriculum"
                  required
                  value={curriculum}
                  onChange={(e) => {
                    setCurriculum(e.target.value);
                    if (e.target.value !== "Other") setOtherCurriculum("");
                  }}
                  className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="">Select Curriculum</option>
                  {curriculumOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </label>
            {curriculum === "Other" && (
              <input
                type="text"
                name="otherCurriculum"
                required
                value={otherCurriculum}
                onChange={(e) => setOtherCurriculum(e.target.value)}
                placeholder="Please specify curriculum (e.g., IB, American, NIOS)"
                className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Subject Interested In <span className="text-error">*</span>
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-secondary text-title-md absolute left-3 pointer-events-none"
                >
                  star
                </span>
                <select
                  name="subject"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (e.target.value !== "Other") setOtherSubject("");
                  }}
                  className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="">Select Subject</option>
                  {mergedSubjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </label>
            {subject === "Other" && (
              <input
                type="text"
                name="otherSubject"
                required
                value={otherSubject}
                onChange={(e) => setOtherSubject(e.target.value)}
                placeholder="Please specify subject(s)"
                className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            )}
          </div>
        </div>
      </div>

      {/* Section 2: Contact Information */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md shadow-sm">
            <span
              className="material-symbols-outlined text-body-md text-tertiary-container"
              aria-hidden="true"
            >
              chat
            </span>
            <span>Contact Information</span>
          </span>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            WhatsApp Number <span className="text-error">*</span>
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
              placeholder="Include country code (e.g., +965 65910346)"
              className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>
        </label>
      </div>

      {/* Section 3: Preferred Demo Time */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md shadow-sm">
            <span
              className="material-symbols-outlined text-body-md text-tertiary-container"
              aria-hidden="true"
            >
              schedule
            </span>
            <span>Preferred Demo Time</span>
          </span>
        </div>

        <p className="font-body text-body-md text-on-surface-variant text-center">
          When would you <strong className="text-primary">prefer to attend</strong> the demo class?
        </p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPreferredTime("Morning")}
            className={
              preferredTime === "Morning"
                ? "flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 border-classic-gold bg-tertiary-container text-on-tertiary-container font-label text-label-lg transition-colors cursor-pointer min-h-[48px]"
                : "flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-outline-variant bg-surface text-on-surface hover:border-secondary font-label text-label-lg transition-colors cursor-pointer min-h-[48px]"
            }
          >
            <span
              className="material-symbols-outlined text-title-lg text-classic-gold"
              aria-hidden="true"
            >
              wb_sunny
            </span>
            <span>Morning</span>
          </button>

          <button
            type="button"
            onClick={() => setPreferredTime("Evening")}
            className={
              preferredTime === "Evening"
                ? "flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 border-classic-gold bg-tertiary-container text-on-tertiary-container font-label text-label-lg transition-colors cursor-pointer min-h-[48px]"
                : "flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-outline-variant bg-surface text-on-surface hover:border-secondary font-label text-label-lg transition-colors cursor-pointer min-h-[48px]"
            }
          >
            <span
              className="material-symbols-outlined text-title-lg text-primary"
              aria-hidden="true"
            >
              dark_mode
            </span>
            <span>Evening</span>
          </button>
        </div>
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-2 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-secondary disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer min-h-[48px]"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            send
          </span>
          <span>{submitting ? "Submitting..." : submitLabel}</span>
        </button>
        <p className="font-body text-body-sm italic text-on-surface-variant text-center">
          {noteText}
        </p>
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
