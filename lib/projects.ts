/** Shared by the website, the admin panel and the API. Safe to import in client components. */
export type ProjectPhoto = { src: string; alt: string };
export type ProjectItem = {
  id: string;
  title: string;
  category: string; // small label above the title, e.g. "Vehicle launch"
  group: string; // the filter tab it sits under
  location: string;
  summary: string;
  hidden: boolean;
  photos: ProjectPhoto[]; // the first photo is the cover
};
export type ProjectsValue = { projects: ProjectItem[]; categories: string[] };
export type PhotoUsage = { count: number; bytes: number };
/** `rev` goes up with every save, so an out-of-date admin tab can't overwrite newer changes. */
export type ProjectsState = ProjectsValue & { rev: number; usage: PhotoUsage };

export const HOME_PROJECTS = 6;
export const MAX_PHOTOS = 20;
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request limit
const MAX_PROJECTS = 300;
const MAX_CATEGORIES = 20;

const UPLOADED = /^\/api\/project-image\/([0-9a-f-]{36})$/;
const BUILT_IN = /^\/images\/[\w./-]+$/;

export const photoSrc = (id: string) => `/api/project-image/${id}`;
/** Database id of an uploaded photo, or null for photos that ship with the website. */
export const uploadedPhotoId = (src: string) => UPLOADED.exec(src)?.[1] ?? null;

const clean = (value: unknown, max: number) => typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
const sameName = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Validates untrusted input from the admin panel. Returns the clean value or a message to show. */
export function parseProjects(input: unknown): { value: ProjectsValue } | { error: string } {
  const raw = (input ?? {}) as { projects?: unknown; categories?: unknown };
  if (!Array.isArray(raw.projects) || !Array.isArray(raw.categories)) return { error: "Invalid request." };
  if (raw.projects.length > MAX_PROJECTS) return { error: `You can add up to ${MAX_PROJECTS} projects.` };

  const categories: string[] = [];
  const addCategory = (name: string) => {
    const existing = categories.find(item => sameName(item, name));
    if (existing) return existing;
    categories.push(name);
    return name;
  };
  for (const item of raw.categories) {
    const name = clean(item, 40);
    if (name && !sameName(name, "All")) addCategory(name);
  }

  const ids = new Set<string>();
  const projects: ProjectItem[] = [];
  for (const item of raw.projects) {
    const p = (item ?? {}) as Partial<Record<keyof ProjectItem, unknown>>;
    const id = clean(p.id, 80), title = clean(p.title, 100), group = clean(p.group, 40);
    if (!/^[\w-]+$/.test(id) || ids.has(id)) return { error: "Invalid project. Please reload the page and try again." };
    if (!title) return { error: "Every project needs a name." };
    if (!group || sameName(group, "All")) return { error: `Choose a tab for “${title}”.` };
    const photos = (Array.isArray(p.photos) ? p.photos : []).map(photo => ({
      src: clean((photo as ProjectPhoto)?.src, 200),
      alt: clean((photo as ProjectPhoto)?.alt, 200) || title
    })).filter(photo => UPLOADED.test(photo.src) || (BUILT_IN.test(photo.src) && !photo.src.includes("..")));
    if (!photos.length) return { error: `Add at least one photo to “${title}”.` };
    if (photos.length > MAX_PHOTOS) return { error: `“${title}” has too many photos (max ${MAX_PHOTOS}).` };
    ids.add(id);
    projects.push({ id, title, group: addCategory(group), category: clean(p.category, 80), location: clean(p.location, 80), summary: clean(p.summary, 600), hidden: p.hidden === true, photos });
  }
  if (categories.length > MAX_CATEGORIES) return { error: `You can have up to ${MAX_CATEGORIES} tabs.` };
  return { value: { projects, categories } };
}
