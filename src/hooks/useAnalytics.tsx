/**
 * Analytics Hook (Growth Lead requirement)
 * Provides event tracking for user behavior analytics.
 * Currently logs to console in development; ready for analytics provider integration.
 */

import { useCallback, useEffect } from "react";

type EventName =
    | "page_view"
    | "simulator_use"
    | "calculator_use"
    | "case_study_view"
    | "quiz_complete"
    | "badge_earned"
    | "share_click"
    | "download_click"
    | "email_capture";

interface EventProperties {
    [key: string]: string | number | boolean | undefined;
}

interface AnalyticsConfig {
    debug?: boolean;
    enabled?: boolean;
}

const defaultConfig: AnalyticsConfig = {
    debug: process.env.NODE_ENV === "development",
    enabled: true,
};

/**
 * Custom hook for tracking analytics events
 * 
 * @example
 * const { trackEvent, trackPageView } = useAnalytics();
 * trackEvent("simulator_use", { scenario: "high_solar" });
 */
export function useAnalytics(config: AnalyticsConfig = defaultConfig) {
    const { debug, enabled } = { ...defaultConfig, ...config };

    // Track event
    const trackEvent = useCallback(
        (eventName: EventName, properties?: EventProperties) => {
            if (!enabled) return;

            const eventData = {
                event: eventName,
                timestamp: new Date().toISOString(),
                url: typeof window !== "undefined" ? window.location.pathname : "",
                ...properties,
            };

            if (debug) {
                console.log("[Analytics]", eventName, eventData);
            }

            // Future: Send to analytics provider
            // Example integrations:
            // - Google Analytics 4: gtag("event", eventName, properties);
            // - Posthog: posthog.capture(eventName, properties);
            // - Mixpanel: mixpanel.track(eventName, properties);
            // - Amplitude: amplitude.track(eventName, properties);

            // Store in localStorage for demo purposes
            if (typeof window !== "undefined") {
                try {
                    const existingEvents = JSON.parse(
                        localStorage.getItem("analytics_events") || "[]"
                    );
                    existingEvents.push(eventData);
                    // Keep only last 100 events
                    const trimmedEvents = existingEvents.slice(-100);
                    localStorage.setItem("analytics_events", JSON.stringify(trimmedEvents));
                } catch (e) {
                    // Silently fail if localStorage is unavailable
                }
            }
        },
        [debug, enabled]
    );

    // Track page view
    const trackPageView = useCallback(
        (pageName?: string) => {
            trackEvent("page_view", {
                page: pageName || (typeof window !== "undefined" ? window.location.pathname : ""),
                referrer: typeof document !== "undefined" ? document.referrer : "",
            });
        },
        [trackEvent]
    );

    // Get stored events (for debugging/demo)
    const getStoredEvents = useCallback(() => {
        if (typeof window === "undefined") return [];
        try {
            return JSON.parse(localStorage.getItem("analytics_events") || "[]");
        } catch {
            return [];
        }
    }, []);

    // Clear stored events
    const clearStoredEvents = useCallback(() => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("analytics_events");
        }
    }, []);

    return {
        trackEvent,
        trackPageView,
        getStoredEvents,
        clearStoredEvents,
    };
}

/**
 * Hook to automatically track page views
 * Use in page components or layout
 */
export function usePageView(pageName?: string) {
    const { trackPageView } = useAnalytics();

    useEffect(() => {
        trackPageView(pageName);
    }, [pageName, trackPageView]);
}

export default useAnalytics;
