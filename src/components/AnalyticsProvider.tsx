"use client";

/**
 * Analytics Provider Component (Growth Lead requirement)
 * Wraps the application to provide analytics context and automatic page view tracking.
 */

import { createContext, useContext, ReactNode, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";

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

interface AnalyticsContextType {
    trackEvent: (eventName: EventName, properties?: EventProperties) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | null>(null);

interface AnalyticsProviderProps {
    children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
    const pathname = usePathname();

    const trackEvent = useCallback((eventName: EventName, properties?: EventProperties) => {
        const eventData = {
            event: eventName,
            timestamp: new Date().toISOString(),
            url: pathname,
            ...properties,
        };

        // Log in development
        if (process.env.NODE_ENV === "development") {
            console.log("[Analytics]", eventName, eventData);
        }

        // Store events locally for demo
        if (typeof window !== "undefined") {
            try {
                const events = JSON.parse(localStorage.getItem("analytics_events") || "[]");
                events.push(eventData);
                localStorage.setItem("analytics_events", JSON.stringify(events.slice(-100)));
            } catch {
                // Silently fail
            }
        }
    }, [pathname]);

    // Auto-track page views on route change
    useEffect(() => {
        trackEvent("page_view", { page: pathname });
    }, [pathname, trackEvent]);

    return (
        <AnalyticsContext.Provider value={{ trackEvent }}>
            {children}
        </AnalyticsContext.Provider>
    );
}

export function useAnalyticsContext() {
    const context = useContext(AnalyticsContext);
    if (!context) {
        // Return a no-op if used outside provider
        return {
            trackEvent: () => { },
        };
    }
    return context;
}

export default AnalyticsProvider;
