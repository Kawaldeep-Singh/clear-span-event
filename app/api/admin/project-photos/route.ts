import { randomUUID } from "node:crypto";
import { Binary } from "mongodb";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { MAX_PHOTO_BYTES, photoSrc } from "@/lib/projects";
import { photosCollection } from "@/lib/projects-server";

export const dynamic = "force-dynamic";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

/** Stores one photo and returns its address. It shows on the website once a project that uses it is saved. */
export async function POST(request: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const file = (await request.formData().catch(() => null))?.get("image");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "No photo received." }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP photo." }, { status: 400 });
  if (file.size > MAX_PHOTO_BYTES) return NextResponse.json({ error: "Photo is too large (max 4 MB)." }, { status: 400 });
  try {
    const id = randomUUID();
    await (await photosCollection()).insertOne({ _id: id, data: new Binary(Buffer.from(await file.arrayBuffer())), contentType: file.type, size: file.size, createdAt: new Date() });
    return NextResponse.json({ ok: true, src: photoSrc(id) });
  } catch (error) {
    console.error("[projects] photo upload failed:", (error as Error).message);
    return NextResponse.json({ error: "Could not save the photo. Please try again." }, { status: 503 });
  }
}
