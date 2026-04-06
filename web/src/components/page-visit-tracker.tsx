"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8000";
const sessionStorageKey = "fengyun_visit_session_id";

function buildSessionId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `fy-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getSessionId() {
  const existing = window.sessionStorage.getItem(sessionStorageKey);
  if (existing) {
    return existing;
  }
  const created = buildSessionId();
  window.sessionStorage.setItem(sessionStorageKey, created);
  return created;
}

function detectDeviceType(userAgent: string) {
  const value = userAgent.toLowerCase();
  if (/ipad|tablet/.test(value)) {
    return "tablet";
  }
  if (/mobile|iphone|android/.test(value)) {
    return "mobile";
  }
  return "desktop";
}

function detectBrowser(userAgent: string) {
  if (userAgent.includes("Edg/")) return "Edge";
  if (userAgent.includes("Chrome/")) return "Chrome";
  if (userAgent.includes("Safari/") && !userAgent.includes("Chrome/")) return "Safari";
  if (userAgent.includes("Firefox/")) return "Firefox";
  return "Other";
}

function detectOs(userAgent: string) {
  if (userAgent.includes("Mac OS X")) return "macOS";
  if (userAgent.includes("Windows")) return "Windows";
  if (userAgent.includes("Android")) return "Android";
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS";
  return "Other";
}

export function PageVisitTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const pagePath = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
    const referer = document.referrer || null;
    const sessionId = getSessionId();

    const payload = {
      session_id: sessionId,
      page_path: pagePath,
      referer,
      utm_source: searchParams.get("utm_source"),
      utm_medium: searchParams.get("utm_medium"),
      utm_campaign: searchParams.get("utm_campaign"),
      device_type: detectDeviceType(userAgent),
      browser: detectBrowser(userAgent),
      os: detectOs(userAgent),
    };

    void fetch(`${apiBaseUrl}/api/portal/visit-events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => undefined);
  }, [pathname, searchParams]);

  return null;
}
