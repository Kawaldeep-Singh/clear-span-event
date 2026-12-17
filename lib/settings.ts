import { companyAddress, contacts, corporateAddress } from "@/data/infrastructure";
import { site } from "@/data/site";

export type ContactPerson = { name: string; phone: string; email: string };
/** mainPhone: company number on every Call button. phones: named people listed in the contact section and footer. */
export type SiteSettings = { mainPhone: string; phones: ContactPerson[]; whatsapp: string; email: string; corporateAddress: string; address: string };
export type PopupFrequency = "session" | "daily" | "always";
export type PopupSettings = {
  enabled: boolean;
  imageVersion: number; // 0 = no image uploaded
  alt: string;
  title: string; // optional text shown under the image
  message: string;
  link: string;
  buttonText: string;
  delaySeconds: number;
  frequency: PopupFrequency;
  startAt: string; // ISO string or ""
  endAt: string;
};

export type HeroStat = { value: string; label: string };
export type HeroSettings = {
  badge: string;
  titleMain: string;
  titleHighlight: string; // shown in gold italic after the main title
  description: string;
  primaryButton: string; // opens the quote form
  secondaryButton: string;
  secondaryLink: string;
  stats: HeroStat[]; // always 4
  imageVersion: number; // 0 = built-in default image
  imageAlt: string;
};

export const SETTINGS_TAG = "site-settings";
export const POPUP_TAG = "popup-settings";
export const HERO_TAG = "hero-settings";
export const DEFAULT_HERO_IMAGE = "/images/structures/hero-marquee-4k.jpg";

export const defaultSiteSettings: SiteSettings = {
  mainPhone: site.contact.phone,
  phones: contacts.map(({ name, phone, email }) => ({ name, phone, email })),
  whatsapp: site.contact.whatsapp.replace(/\D/g, ""),
  email: site.contact.email,
  corporateAddress,
  address: companyAddress
};

export const defaultPopupSettings: PopupSettings = {
  enabled: false, imageVersion: 0, alt: "", title: "", message: "", link: "", buttonText: "", delaySeconds: 3, frequency: "session", startAt: "", endAt: ""
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (number: string, text?: string) => `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const popupImageSrc = (version: number) => `/api/popup-image?v=${version}`;
export const heroImageSrc = (version: number) => version ? `/api/hero-image?v=${version}` : DEFAULT_HERO_IMAGE;

export const defaultHeroSettings: HeroSettings = {
  badge: "ISO 9001:2015 certified · 15+ years on the ground",
  titleMain: "Imported German marquees",
  titleHighlight: "& turnkey event infrastructure.",
  description: site.hero.description,
  primaryButton: "Get a quote",
  secondaryButton: "View our projects",
  secondaryLink: "/projects",
  stats: site.stats.map(({ value, label }) => ({ value, label })),
  imageVersion: 0,
  imageAlt: ""
};

const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const safeLink = (value: unknown) => { const link = clean(value, 300); return /^(https?:\/\/|\/|tel:|mailto:|#)/i.test(link) ? link : ""; };

/** Empty fields fall back to the built-in text, so the hero never shows blank. */
export function normalizeHeroSettings(input: unknown): HeroSettings {
  const raw = (input ?? {}) as Partial<Record<keyof HeroSettings, unknown>>;
  const d = defaultHeroSettings;
  const stats = Array.isArray(raw.stats) ? raw.stats : [];
  const version = Number(raw.imageVersion);
  return {
    badge: clean(raw.badge, 100) || d.badge,
    titleMain: clean(raw.titleMain, 80) || d.titleMain,
    // These two may be cleared on purpose (no highlight / no second button); only missing means "use default".
    titleHighlight: raw.titleHighlight === undefined ? d.titleHighlight : clean(raw.titleHighlight, 80),
    description: clean(raw.description, 400) || d.description,
    primaryButton: clean(raw.primaryButton, 30) || d.primaryButton,
    secondaryButton: raw.secondaryButton === undefined ? d.secondaryButton : clean(raw.secondaryButton, 30),
    secondaryLink: safeLink(raw.secondaryLink) || d.secondaryLink,
    stats: d.stats.map((fallback, index) => {
      const item = (stats[index] ?? {}) as Partial<HeroStat>;
      const value = clean(item.value, 20), label = clean(item.label, 30);
      return value && label ? { value, label } : fallback;
    }),
    imageVersion: Number.isFinite(version) && version > 0 ? version : 0,
    imageAlt: clean(raw.imageAlt, 160)
  };
}

/** Validates untrusted input (from the admin form or the database) into SiteSettings. */
export function normalizeSiteSettings(input: unknown): SiteSettings {
  const raw = (input ?? {}) as Partial<Record<keyof SiteSettings, unknown>>;
  const phones = Array.isArray(raw.phones)
    ? raw.phones.map(item => ({ name: clean((item as ContactPerson)?.name, 60), phone: clean((item as ContactPerson)?.phone, 24), email: clean((item as ContactPerson)?.email, 120) })).filter(item => item.phone.replace(/\D/g, "").length >= 8).slice(0, 5)
    : [];
  const mainPhone = clean(raw.mainPhone, 24);
  // Details saved before mainPhone existed still hold the old WhatsApp number, so those use the new default.
  const whatsapp = raw.mainPhone === undefined ? "" : clean(raw.whatsapp, 20).replace(/\D/g, "");
  return {
    mainPhone: mainPhone.replace(/\D/g, "").length >= 8 ? mainPhone : defaultSiteSettings.mainPhone,
    phones: phones.length ? phones : defaultSiteSettings.phones,
    whatsapp: whatsapp.length >= 10 ? whatsapp : defaultSiteSettings.whatsapp,
    email: clean(raw.email, 120) || defaultSiteSettings.email,
    // May be cleared on purpose; only missing means "use default".
    corporateAddress: raw.corporateAddress === undefined ? defaultSiteSettings.corporateAddress : clean(raw.corporateAddress, 300),
    address: clean(raw.address, 300) || defaultSiteSettings.address
  };
}

export function normalizePopupSettings(input: unknown): PopupSettings {
  const raw = (input ?? {}) as Partial<Record<keyof PopupSettings, unknown>>;
  const date = (value: unknown) => { const text = clean(value, 40); return text && !Number.isNaN(Date.parse(text)) ? new Date(text).toISOString() : ""; };
  const link = clean(raw.link, 300);
  const delay = Number(raw.delaySeconds);
  return {
    enabled: raw.enabled === true || raw.enabled === "true" || raw.enabled === "on",
    imageVersion: Number.isFinite(Number(raw.imageVersion)) ? Number(raw.imageVersion) : 0,
    alt: clean(raw.alt, 160),
    title: clean(raw.title, 80),
    message: clean(raw.message, 300),
    link: /^(https?:\/\/|\/|tel:|mailto:)/i.test(link) ? link : "",
    buttonText: clean(raw.buttonText, 40),
    delaySeconds: Number.isFinite(delay) ? Math.min(Math.max(Math.round(delay), 0), 120) : 3,
    frequency: (["session", "daily", "always"] as const).includes(raw.frequency as PopupFrequency) ? raw.frequency as PopupFrequency : "session",
    startAt: date(raw.startAt),
    endAt: date(raw.endAt)
  };
}
