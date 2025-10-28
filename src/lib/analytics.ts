import { useRef, useCallback } from "react";
import { useHardal } from "hardal/react";
import type { AnalyticsEventTypeValue, BaseEventData } from "../types/analytics";
import { hasConsent } from "./cookies";

// Re-export for convenience
export { AnalyticsEventType } from "../types/analytics";
export type { AnalyticsEventTypeValue } from "../types/analytics";

// Generate session ID (outside hook to persist across renders)
const generateSessionId = (): string => {
  return `session_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
};

// Session ID singleton
let sessionId = generateSessionId();

// Custom Analytics Hook
export function useAnalytics() {
  const { track: hardalTrack, distinct: hardalDistinct } = useHardal();
  // Check cookie consent before enabling analytics
  const isEnabledRef = useRef(hasConsent());

  // Get base event data
  const getBaseEventData = useCallback((): BaseEventData => {
    return {
      timestamp: Date.now(),
      sessionId: sessionId,
    };
  }, []);

  // Main tracking function
  const track = useCallback(
    async (eventType: AnalyticsEventTypeValue, eventData: Record<string, any> = {}) => {
      if (!isEnabledRef.current) return;

      const fullEventData = {
        event: eventType,
        ...getBaseEventData(),
        ...eventData,
      };

      // Console log for debugging
      console.group(`📊 Analytics Event: ${eventType}`);
      console.log("Event Type:", eventType);
      console.log("Event Data:", eventData);
      console.log("Full Payload:", fullEventData);
      console.log("Timestamp:", new Date(fullEventData.timestamp).toISOString());
      console.groupEnd();

      // Send to Hardal SDK
      try {
        await hardalTrack(`akifcan_${eventType}`, eventData);
        console.log(`✅ Event sent to Hardal: ${eventType}`);
      } catch (error) {
        console.error(`❌ Failed to send event to Hardal: ${eventType}`, error);
      }
    },
    [hardalTrack, getBaseEventData]
  );

  return {
    track,
    distinct: hardalDistinct
  };
}
