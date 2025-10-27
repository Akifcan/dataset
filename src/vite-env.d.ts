/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_HARDAL_WEBSITE_ID: string;
  readonly VITE_HARDAL_HOST_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
