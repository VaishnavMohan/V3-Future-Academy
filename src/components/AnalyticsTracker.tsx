"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

let fallbackVid = "";
let fallbackSid = "";

function getIds() {
  if (!fallbackVid) {
    fallbackVid = `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }
  if (!fallbackSid) {
    fallbackSid = `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  let visitorId = fallbackVid;
  let sessionId = fallbackSid;

  try {
    const storedVid = window.localStorage.getItem("v3_vid");
    if (storedVid) {
      visitorId = storedVid;
    } else {
      window.localStorage.setItem("v3_vid", visitorId);
    }
  } catch {
    // Safari private mode / storage blocked fallback
  }

  try {
    const storedSid = window.sessionStorage.getItem("v3_sid");
    if (storedSid) {
      sessionId = storedSid;
    } else {
      window.sessionStorage.setItem("v3_sid", sessionId);
    }
  } catch {
    // Safari private mode / storage blocked fallback
  }

  return { visitorId, sessionId };
}

function getDevice(): "mobile" | "desktop" {
  const isTouchSmall = window.innerWidth < 768;
  const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent || ""
  );
  return isTouchSmall || isMobileUa ? "mobile" : "desktop";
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

function sendTrack(payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const { visitorId, sessionId } = getIds();
    const device = getDevice();
    const source = getSource();

    sendTrack({
      type: "pageview",
      path: pathname,
      visitorId,
      sessionId,
      device,
      source,
    });

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        sendTrack({
          type: "heartbeat",
          path: pathname,
          visitorId,
          sessionId,
          device,
        });
      }
    }, 25000);

    function handleVisibility() {
      if (document.visibilityState === "visible") {
        sendTrack({
          type: "heartbeat",
          path: pathname,
          visitorId,
          sessionId,
          device,
        });
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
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
      sendTrack({
        type: "click",
        path: pathname,
        visitorId,
        sessionId,
        device: getDevice(),
        label,
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
