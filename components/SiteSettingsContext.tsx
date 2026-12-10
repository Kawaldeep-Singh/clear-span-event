"use client";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { defaultSiteSettings } from "@/lib/settings";
import type { SiteSettings } from "@/lib/settings";

const SiteSettingsContext = createContext<SiteSettings>(defaultSiteSettings);

export function SiteSettingsProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

export const useSiteSettings = () => useContext(SiteSettingsContext);
