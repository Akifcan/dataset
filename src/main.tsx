import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { HardalProvider } from "hardal/react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HardalProvider
      disabled={import.meta.env.MODE === "development"}
      config={{
        website: import.meta.env.VITE_HARDAL_WEBSITE_ID,
        hostUrl: import.meta.env.VITE_HARDAL_HOST_URL,
      }}
      autoPageTracking={true} // ✅ Tracks all route changes
    >
      <App />
    </HardalProvider>
  </StrictMode>
);
