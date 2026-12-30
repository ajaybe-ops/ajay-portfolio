import { base44 } from "@/api/base44Client";

// Unified event tracking — sends to both Base44 analytics and Google
// Analytics (if the gtag snippet is present in index.html).
export function trackEvent({ eventName, properties = {} }) {
  base44.analytics.track({ eventName, properties });
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, properties);
  }
}