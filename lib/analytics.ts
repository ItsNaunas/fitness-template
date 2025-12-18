// @CRITICAL: DO NOT REMOVE
// This file provides analytics tracking hooks for the application.
// Implementation is a stub that logs in development and no-ops in production
// unless wired to an analytics provider.
//
// Do not remove this file or the track function signature.

/**
 * Analytics Event Tracking
 * 
 * Stub implementation for event tracking.
 * In development: logs to console
 * In production: no-op (wire to your analytics provider)
 * 
 * @param eventName - Name of the event to track
 * @param payload - Optional event data
 */
export function track(eventName: string, payload?: Record<string, unknown>): void {
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", eventName, payload || {})
  }
  
  // TODO: Wire to analytics provider (e.g., Plausible, PostHog, custom)
  // Example:
  // if (typeof window !== "undefined" && window.plausible) {
  //   window.plausible(eventName, { props: payload })
  // }
}

/**
 * Track page view
 * Call this manually if using custom routing
 */
export function trackPageView(path: string): void {
  track("pageview", { path })
}

/**
 * Track form submission attempt
 */
export function trackFormSubmit(formName: string, success: boolean): void {
  track("form_submit", { formName, success })
}

/**
 * Track CTA click
 */
export function trackCtaClick(ctaLocation: string, ctaText: string): void {
  track("cta_click", { location: ctaLocation, text: ctaText })
}

