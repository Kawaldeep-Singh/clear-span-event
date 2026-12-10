import "server-only";
import { unstable_cache } from "next/cache";
import { getDb } from "./db";
import { defaultHeroSettings, defaultPopupSettings, defaultSiteSettings, HERO_TAG, normalizeHeroSettings, normalizePopupSettings, normalizeSiteSettings, POPUP_TAG, SETTINGS_TAG } from "./settings";
import type { HeroSettings, PopupSettings, SiteSettings } from "./settings";

type SettingsDoc = { _id: string; value: unknown; updatedAt: Date };

export async function settingsCollection() {
  return (await getDb()).collection<SettingsDoc>("settings");
}

async function readSetting(id: string) {
  return (await (await settingsCollection()).findOne({ _id: id }))?.value;
}

// Cached until an admin saves (revalidateTag); falls back to the built-in details if the database is unreachable.
export const getSiteSettings = unstable_cache(async (): Promise<SiteSettings> => {
  try { return normalizeSiteSettings(await readSetting("site")); }
  catch (error) { console.error("[settings] using defaults:", (error as Error).message); return defaultSiteSettings; }
}, ["site-settings-v1"], { tags: [SETTINGS_TAG], revalidate: 3600 });

export const getPopupSettings = unstable_cache(async (): Promise<PopupSettings> => {
  try { return normalizePopupSettings(await readSetting("popup")); }
  catch (error) { console.error("[popup] using defaults:", (error as Error).message); return defaultPopupSettings; }
}, ["popup-settings-v1"], { tags: [POPUP_TAG], revalidate: 3600 });

export const getHeroSettings = unstable_cache(async (): Promise<HeroSettings> => {
  try { return normalizeHeroSettings(await readSetting("hero")); }
  catch (error) { console.error("[hero] using defaults:", (error as Error).message); return defaultHeroSettings; }
}, ["hero-settings-v1"], { tags: [HERO_TAG], revalidate: 3600 });

export async function writeSetting(id: string, value: unknown) {
  await (await settingsCollection()).updateOne({ _id: id }, { $set: { value, updatedAt: new Date() } }, { upsert: true });
}
