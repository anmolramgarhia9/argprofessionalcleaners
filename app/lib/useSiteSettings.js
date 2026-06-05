"use client";

// Shared site settings (logo + contact) delivered via React context.
//
// The value is fetched ONCE on the server (in the root layout) and seeded into
// this provider, so client components (Header, StickyCTA, WhatsApp button) have
// the correct phone/logo in their FIRST server-rendered paint. No client-side
// fetch, no flash of default content before Firestore responds.
import { createContext, useContext } from "react";

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ value, children }) {
  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

// Returns { logoSrc, contact } — already populated at first paint.
export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
