"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function getIds() {
  let visitorId = localStorage.getItem("v3_vid");
  if (!visitorId) {
    visitorId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem("v3_vid", visitorId);
  }
  let sessionId = sessionStorage.getItem("v3_sid");
  if (!sessionId) {
    sessionId = `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem("v3_sid", sessionId);
  }
  return { visitorId, sessionId };
}

function getDevice(): "mobile" | "desktop" {
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

function getSource(): string {
  const params = new URLSearchParams(window.location.search);
  const utm = params.get("utm_source");
  if (utm) return utm;
  const ref = document.referrer;
  if (!ref) return "Direct";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    if (host.includes("instagram")) return "Instagram";
    if (host.includes("google")) return "Google";
    if (host.includes("facebook") || host.includes("fb.")) return "Facebook";
    if (host.includes("youtube")) return "YouTube";
    if (host.includes("whatsapp") || host.includes("wa.me")) return "WhatsApp";
    if (host === window.location.hostname) return "Direct";
    return host;
  } catch {
    return "Direct";
  }
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const { visitorId, sessionId } = getIds();
    const device = getDevice();
    const source = getSource();

    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "pageview",
        path: pathname,
        visitorId,
        sessionId,
        device,
        source,
      }),
    }).catch(() => {});

    const interval = setInterval(() => {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "heartbeat",
          path: pathname,
          visitorId,
          sessionId,
          device,
        }),
      }).catch(() => {});
    }, 35000);

    return () => clearInterval(interval);
  }, [pathname]);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("a, button");
      if (!clickable) return;

      const labelAttr = clickable.getAttribute("data-track");
      const href = clickable.getAttribute("href") || "";
      let label = labelAttr || "";

      if (!label) {
        if (href.includes("wa.me")) label = "WhatsApp Button";
        else if (href.startsWith("tel:")) label = "Call Button";
        else if (href.includes("instagram.com")) label = "Instagram Link";
        else {
          const text = clickable.textContent?.trim() || "";
          if (
            /book|demo|apply|submit|explore|match|teach/i.test(text) &&
            text.length <= 40
          ) {
            label = text;
          }
        }
      }

      if (!label) return;
      const { visitorId, sessionId } = getIds();
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "click",
          path: pathname,
          visitorId,
          sessionId,
          device: getDevice(),
          label,
        }),
        keepalive: true,
      }).catch(() => {});
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
