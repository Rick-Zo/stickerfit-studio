"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { analyticsChoice, consentKey, trackEvent } from "@/lib/analytics";

function subscribe(callback: () => void) {
  window.addEventListener("stickerfit-consent", callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener("stickerfit-consent", callback); window.removeEventListener("storage", callback); };
}

function choose(value: "allowed" | "denied" | "unknown") {
  try {
    if (value === "unknown") localStorage.removeItem(consentKey);
    else localStorage.setItem(consentKey, value);
    if (value !== "allowed") {
      for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith("stickerfit-")) sessionStorage.removeItem(key);
      }
    }
  } catch { /* Browser storage is optional. */ }
  window.dispatchEvent(new Event("stickerfit-consent"));
}

export function AnalyticsConsent() {
  const choice = useSyncExternalStore(subscribe, analyticsChoice, () => "unknown" as const);
  const pathname = usePathname();
  useEffect(() => {
    if (choice !== "allowed") return;
    trackEvent("page_view");
    if (pathname === "/products/sticker-shop-starter-pack/") trackEvent("product_view");
  }, [choice, pathname]);
  return <>
    <button type="button" className="privacy-choice" onClick={() => choose(choice === "allowed" ? "denied" : "unknown")}>
      {choice === "allowed" ? "Turn off usage analytics" : "Privacy choices"}
    </button>
    {choice === "unknown" ? <aside className="consent-notice" aria-label="Usage analytics choice">
      <p><strong>Help improve StickerFit?</strong> Optional usage analytics show which tools help. Artwork and cost inputs stay on your device. <Link href="/privacy/">Privacy details</Link></p>
      <div className="pricing-actions">
        <button type="button" className="action-button ghost" onClick={() => choose("denied")}>Essential only</button>
        <button type="button" className="action-button" onClick={() => choose("allowed")}>Allow usage analytics</button>
      </div>
    </aside> : null}
  </>;
}
