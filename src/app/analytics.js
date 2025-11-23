// src/app/analytics.js

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return; // only run in browser
  if (!window.gtag) return;

  window.gtag("event", eventName, params);
}
