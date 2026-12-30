export type MetricName = "page_view" | "calculator_used" | "export_svg" | "export_csv" | "offer_impression" | "offer_click" | "product_view" | "checkout_click";
const pending = new Set<string>();
export const consentKey = "stickerfit-analytics-consent";

export function analyticsChoice(): "allowed" | "denied" | "unknown" {
  if (typeof window === "undefined") return "unknown";
  if (navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return "denied";
  try {
    const value = localStorage.getItem(consentKey);
    return value === "allowed" || value === "denied" ? value : "unknown";
  } catch { return "denied"; }
}

export function trackEvent(name: MetricName, placement = "page") {
  if (analyticsChoice() !== "allowed") return;
  try {
    const page = window.location.pathname;
    const key = `stickerfit-sent:${name}:${page}:${placement}`;
    if (sessionStorage.getItem(key) || pending.has(key)) return;
    let session = sessionStorage.getItem("stickerfit-metrics-session");
    if (!session) {
      session = crypto.randomUUID();
      sessionStorage.setItem("stickerfit-metrics-session", session);
    }
    let attribution = sessionStorage.getItem("stickerfit-attribution");
    if (!attribution) {
      const known = ["google", "bing", "pinterest", "youtube", "reddit", "facebook", "newsletter"];
      const utm = new URLSearchParams(window.location.search).get("utm_source")?.toLowerCase();
      let source = utm && known.includes(utm) ? utm : "direct";
      if (!utm && document.referrer) {
        const host = new URL(document.referrer).hostname;
        if (host !== window.location.hostname) source = known.find((item) => host.split(".").includes(item)) ?? "other";
      }
      attribution = JSON.stringify({ source, landing: page });
      sessionStorage.setItem("stickerfit-attribution", attribution);
    }
    const body = JSON.stringify({ name, page, placement, session, ...JSON.parse(attribution), consent: true });
    // Keep checkout navigation independent of telemetry delivery.
    pending.add(key);
    void fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true })
      .then((response) => { if (response.ok) sessionStorage.setItem(key, "1"); }).catch(() => {}).finally(() => pending.delete(key));
  } catch { /* The calculator and checkout remain usable with storage or network restrictions. */ }
}
