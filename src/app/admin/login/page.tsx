"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-deep-academy-navy flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface rounded-xl border border-outline-variant shadow-2xl p-8 flex flex-col gap-6">
        <div className="flex items-center gap-3 pb-4 border-b border-outline-variant">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="V3 Future Academy logo"
            className="w-12 h-12 object-contain rounded"
          />
          <div>
            <h1 className="font-headline text-headline-sm text-primary">
              V3 Future Academy CMS
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Administrator Sign In
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              Admin Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter CMS password"
              className="w-full rounded border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </label>

          {error && (
            <div className="rounded bg-error/10 border border-error/30 px-3 py-2">
              <p className="font-body text-body-sm text-error">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-classic-gold text-charcoal-ink font-label text-label-lg hover:bg-tertiary-container transition-colors disabled:opacity-60 cursor-pointer"
          >
            <span>{loading ? "Signing in..." : "Sign In to CMS"}</span>
          </button>
        </form>

        <div className="pt-3 border-t border-outline-variant flex items-center justify-between text-body-sm">
          <Link href="/" className="text-primary hover:underline font-label text-label-md">
            ← Back to Website
          </Link>
          <span className="font-mono text-label-sm text-on-surface-variant">
            Protected Portal
          </span>
        </div>
      </div>
    </div>
  );
}
