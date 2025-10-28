import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { HardalProvider } from "hardal/react";
import { hasConsent } from "./lib/cookies";

// Check if analytics should be enabled (dev mode or no consent)
const isAnalyticsDisabled =
  import.meta.env.MODE === "development" || !hasConsent();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HardalProvider
      disabled={isAnalyticsDisabled}
      config={{
        website: import.meta.env.VITE_HARDAL_WEBSITE_ID,
        hostUrl: import.meta.env.VITE_HARDAL_HOST_URL,
      }}
      autoPageTracking={hasConsent()} // Only track if consent is given
    >
      <App />
    </HardalProvider>
  </StrictMode>
);
