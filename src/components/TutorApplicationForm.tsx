"use client";

import { useRef, useState } from "react";
import { TutorPageContent } from "@/lib/cms-types";

interface TutorApplicationFormProps {
  tutorPage: TutorPageContent;
}

export function TutorApplicationForm({ tutorPage }: TutorApplicationFormProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [email, setEmail] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [qualification, setQualification] = useState("");
  const [subjects, setSubjects] = useState<string[]>([]);
  const [otherChecked, setOtherChecked] = useState(false);
  const [otherSubject, setOtherSubject] = useState("");
  const [gradeLevels, setGradeLevels] = useState<string[]>([]);
  const [yearsExperience, setYearsExperience] = useState("");
  const [onlineExperience, setOnlineExperience] = useState("");
  const [availability, setAvailability] = useState("");
  const [expectedHourlyFee, setExpectedHourlyFee] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [resumeName, setResumeName] = useState("");

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  function toggleSubject(item: string) {
    setSubjects((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  function toggleGrade(item: string) {
    setGradeLevels((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  async function handleResumeUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        url?: string;
        fileName?: string;
        error?: string;
      };
      if (!res.ok || !data.url) {
        setErrorMsg(data.error || "Could not upload CV/Resume.");
      } else {
        setResumeUrl(data.url);
        setResumeName(data.fileName || file.name);
      }
    } catch {
      setErrorMsg("Network error while uploading CV/Resume.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (subjects.length === 0 && (!otherChecked || !otherSubject.trim())) {
      setErrorMsg("Please select at least one subject you can teach.");
      return;
    }
    if (gradeLevels.length === 0) {
      setErrorMsg("Please select at least one grade level you can teach.");
      return;
    }
    if (!resumeUrl) {
      setErrorMsg("Please upload your updated CV/Resume (PDF or image).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/tutor-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          whatsappNumber,
          email,
          currentLocation,
          qualification,
          subjects,
          otherSubject: otherChecked ? otherSubject : "",
          gradeLevels,
          yearsExperience,
          onlineExperience,
          availability,
          expectedHourlyFee,
          resumeUrl,
          resumeName,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to submit application.");
      } else {
        setSubmitted(true);
        setFullName("");
        setWhatsappNumber("");
        setEmail("");
        setCurrentLocation("");
        setQualification("");
        setSubjects([]);
        setOtherChecked(false);
        setOtherSubject("");
        setGradeLevels([]);
        setYearsExperience("");
        setOnlineExperience("");
        setAvailability("");
        setExpectedHourlyFee("");
        setResumeUrl("");
        setResumeName("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Section 1: Personal & Academic Details */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-outline-variant">
          <span className="w-7 h-7 rounded-full bg-deep-academy-navy text-on-primary font-mono text-label-sm flex items-center justify-center">
            01
          </span>
          <h2 className="font-headline text-headline-sm text-primary">
            Personal &amp; Academic Profile
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Full Name <span className="text-error">*</span>
            </span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Priya Nair"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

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
                inputMode="numeric"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded border border-outline-variant bg-surface pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Email Address <span className="text-error">*</span>
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tutor@example.com"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Current Location <span className="text-error">*</span>
            </span>
            <input
              type="text"
              required
              value={currentLocation}
              onChange={(e) => setCurrentLocation(e.target.value)}
              placeholder="e.g., Kochi, Kerala / Kuwait"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Educational Qualification <span className="text-error">*</span>
          </span>
          <input
            type="text"
            required
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            placeholder="e.g., M.Sc. Mathematics, B.Ed."
            className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
          />
        </label>
      </div>

      {/* Section 2: Subjects, Grades & Experience */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2.5 pb-2 border-b border-outline-variant">
          <span className="w-7 h-7 rounded-full bg-deep-academy-navy text-on-primary font-mono text-label-sm flex items-center justify-center">
            02
          </span>
          <h2 className="font-headline text-headline-sm text-primary">
            Teaching Scope &amp; Experience
          </h2>
        </div>

        {/* Subjects Multi-select Pills */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">
            Which subjects can you teach? <span className="text-error">*</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {tutorPage.subjectsList.map((sub) => {
              const checked = subjects.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleSubject(sub)}
                  className={
                    checked
                      ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md border border-deep-academy-navy transition-colors cursor-pointer"
                      : "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary font-label text-label-md transition-colors cursor-pointer"
                  }
                >
                  <span
                    className="material-symbols-outlined text-body-md"
                    aria-hidden="true"
                  >
                    {checked ? "check_box" : "check_box_outline_blank"}
                  </span>
                  <span>{sub}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setOtherChecked((p) => !p)}
              className={
                otherChecked
                  ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-deep-academy-navy text-on-primary font-label text-label-md border border-deep-academy-navy transition-colors cursor-pointer"
                  : "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary font-label text-label-md transition-colors cursor-pointer"
              }
            >
              <span
                className="material-symbols-outlined text-body-md"
                aria-hidden="true"
              >
                {otherChecked ? "check_box" : "check_box_outline_blank"}
              </span>
              <span>Other</span>
            </button>
          </div>

          {otherChecked && (
            <input
              type="text"
              value={otherSubject}
              onChange={(e) => setOtherSubject(e.target.value)}
              placeholder="Specify other subject(s)..."
              className="mt-1 w-full rounded border border-outline-variant bg-surface px-4 py-2 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          )}
        </div>

        {/* Grade Levels Multi-select Pills */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">
            Which grade levels can you teach?{" "}
            <span className="text-error">*</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {tutorPage.gradeLevelsList.map((lvl) => {
              const checked = gradeLevels.includes(lvl);
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => toggleGrade(lvl)}
                  className={
                    checked
                      ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-classic-gold text-charcoal-ink font-label text-label-md border border-classic-gold transition-colors cursor-pointer"
                      : "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-classic-gold font-label text-label-md transition-colors cursor-pointer"
                  }
                >
                  <span
                    className="material-symbols-outlined text-body-md"
                    aria-hidden="true"
                  >
                    {checked ? "check_circle" : "radio_button_unchecked"}
                  </span>
                  <span>{lvl}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Years of Teaching Experience <span className="text-error">*</span>
            </span>
            <input
              type="text"
              required
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
              placeholder="e.g., 4 years"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Do you have online teaching experience?{" "}
              <span className="text-error">*</span>
            </span>
            <select
              required
              value={onlineExperience}
              onChange={(e) => setOnlineExperience(e.target.value)}
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="">Select an option</option>
              <option value="Yes — 1-to-1 & Group Online">
                Yes — 1-to-1 &amp; Group Online
              </option>
              <option value="Yes — 1-to-1 Online">Yes — 1-to-1 Online</option>
              <option value="No — Classroom Only (Willing to Learn)">
                No — Classroom Only (Willing to Learn)
              </option>
            </select>
          </label>
        </div>
      </div>

      {/* Section 3: Availability, Expected Fee & CV Upload */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-outline-variant">
          <span className="w-7 h-7 rounded-full bg-deep-academy-navy text-on-primary font-mono text-label-sm flex items-center justify-center">
            03
          </span>
          <h2 className="font-headline text-headline-sm text-primary">
            Availability, Fee &amp; CV/Resume
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              How many days/hours can you work?{" "}
              <span className="text-error">*</span>
            </span>
            <input
              type="text"
              required
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="e.g., 6 days / 3–4 hours daily"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-on-surface">
              Expected Hourly Teaching Fee <span className="text-error">*</span>
            </span>
            <input
              type="text"
              required
              value={expectedHourlyFee}
              onChange={(e) => setExpectedHourlyFee(e.target.value)}
              placeholder="e.g., ₹400/hr or 2 KWD/hr"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>
        </div>

        {/* CV / Resume Upload Dropzone */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Please upload your updated CV/Resume{" "}
            <span className="text-error">*</span>
          </span>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,application/pdf,image/*"
            onChange={handleResumeUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="w-full rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low hover:border-primary hover:bg-secondary-container/30 transition-colors p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-headline-md text-primary"
              aria-hidden="true"
            >
              {resumeUrl ? "task" : "upload_file"}
            </span>
            {uploading ? (
              <span className="font-label text-label-md text-primary">
                Uploading CV/Resume...
              </span>
            ) : resumeUrl ? (
              <>
                <span className="font-label text-label-md text-primary">
                  Uploaded: {resumeName}
                </span>
                <span className="font-body text-body-sm text-secondary">
                  Click to replace file
                </span>
              </>
            ) : (
              <>
                <span className="font-label text-label-md text-primary">
                  Click to upload PDF or Image (Max 10 MB)
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Your updated CV/Resume helps us match you faster
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg hover:bg-tertiary-container transition-colors disabled:opacity-60 cursor-pointer min-h-[44px]"
        >
          <span>{submitting ? "Submitting..." : tutorPage.formSubmitText}</span>
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            send
          </span>
        </button>
        <span className="font-body text-body-sm text-on-surface-variant">
          Shortlisted candidates will be contacted via WhatsApp / Email.
        </span>
      </div>

      {errorMsg && (
        <div className="rounded-md bg-error/10 text-error p-4 border border-error/30">
          <p className="font-body text-body-md">{errorMsg}</p>
        </div>
      )}

      {submitted && (
        <div className="rounded-md bg-secondary-container text-on-secondary-container p-4 border border-mist-blue">
          <p className="font-body text-body-md">{tutorPage.formSuccessText}</p>
        </div>
      )}
    </form>
  );
}
