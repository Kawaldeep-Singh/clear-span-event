import "server-only";
import type { Binary } from "mongodb";
import { unstable_cache } from "next/cache";
import { projectGallery, projectGroups } from "@/data/infrastructure";
import { getDb } from "./db";
import { uploadedPhotoId } from "./projects";
import type { PhotoUsage, ProjectsState, ProjectsValue } from "./projects";

export const PROJECTS_TAG = "projects";
const DOC_ID = "projects";

type ProjectsDoc = { _id: string; value: ProjectsValue; rev: number; updatedAt: Date };
type PhotoDoc = { _id: string; data: Binary; contentType: string; size: number; createdAt: Date };

const projectsCollection = async () => (await getDb()).collection<ProjectsDoc>("settings");
export const photosCollection = async () => (await getDb()).collection<PhotoDoc>("project_photos");

/** The projects that ship with the code: used until the first save, and if the database is unreachable. */
const defaultProjects: ProjectsValue = {
  projects: projectGallery.map(item => ({
    id: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    title: item.title,
    category: item.category,
    group: item.group,
    location: item.location ?? "",
    summary: item.summary ?? "",
    hidden: false,
    photos: item.photos?.length ? item.photos : [{ src: item.image, alt: item.alt }]
  })),
  categories: projectGroups.filter(name => name !== "All")
};

/** The old "Games" tab is now part of "Sports & golf"; this also moves projects saved from the admin panel before the merge. */
function mergeGamesTab(value: ProjectsValue): ProjectsValue {
  const from = "Games", into = "Sports & golf";
  if (!value.categories.includes(from) || !value.categories.includes(into)) return value;
  return {
    projects: value.projects.map(item => item.group === from ? { ...item, group: into } : item),
    categories: value.categories.filter(name => name !== from)
  };
}

// Cached until an admin saves (revalidateTag). Throws on a database error, so a failure is never cached.
const readCached = unstable_cache(
  async (): Promise<ProjectsValue | null> => (await (await projectsCollection()).findOne({ _id: DOC_ID }))?.value ?? null,
  ["projects-v1"], { tags: [PROJECTS_TAG], revalidate: 3600 }
);

/** Visible projects for the website, plus the tabs that have at least one of them. */
export async function getPublicProjects(): Promise<ProjectsValue> {
  let value = defaultProjects;
  try { value = (await readCached()) ?? defaultProjects; }
  catch (error) { console.error("[projects] using defaults:", (error as Error).message); }
  value = mergeGamesTab(value);
  const projects = value.projects.filter(item => !item.hidden);
  return { projects, categories: value.categories.filter(name => projects.some(item => item.group === name)) };
}

async function photoUsage(): Promise<PhotoUsage> {
  const [total] = await (await photosCollection()).aggregate<PhotoUsage>([{ $group: { _id: null, count: { $sum: 1 }, bytes: { $sum: "$size" } } }]).toArray();
  return { count: total?.count ?? 0, bytes: total?.bytes ?? 0 };
}

/** Always fresh, for the admin panel. Throws if the database is unreachable, so defaults are never edited by mistake. */
export async function getProjectsState(): Promise<ProjectsState> {
  const [doc, usage] = await Promise.all([(await projectsCollection()).findOne({ _id: DOC_ID }), photoUsage()]);
  return { ...mergeGamesTab(doc?.value ?? defaultProjects), rev: doc?.rev ?? 0, usage };
}

/** Saves the whole list. Returns null if someone else saved since `rev` was loaded. */
export async function saveProjects(value: ProjectsValue, rev: number): Promise<ProjectsState | null> {
  const collection = await projectsCollection();
  const next = rev + 1;
  if (rev === 0) {
    try { await collection.insertOne({ _id: DOC_ID, value, rev: next, updatedAt: new Date() }); }
    catch (error) { if ((error as { code?: number }).code === 11000) return null; throw error; }
  } else {
    const result = await collection.updateOne({ _id: DOC_ID, rev }, { $set: { value, rev: next, updatedAt: new Date() } });
    if (!result.matchedCount) return null;
  }
  // The save is done; a problem from here on must not be reported as a failed save.
  let usage: PhotoUsage = { count: 0, bytes: 0 };
  try { await removeUnusedPhotos(value); usage = await photoUsage(); }
  catch (error) { console.error("[projects] photo clean-up:", (error as Error).message); }
  return { ...value, rev: next, usage };
}

/** Frees the space of photos no project uses. Uploads under an hour old are kept: they may belong to a save in progress. */
async function removeUnusedPhotos(value: ProjectsValue) {
  const used = value.projects.flatMap(item => item.photos.map(photo => uploadedPhotoId(photo.src))).filter((id): id is string => id !== null);
  await (await photosCollection()).deleteMany({ _id: { $nin: used }, createdAt: { $lt: new Date(Date.now() - 60 * 60 * 1000) } });
}
