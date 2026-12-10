import { Binary } from "mongodb";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { HERO_TAG, normalizeHeroSettings } from "@/lib/settings";
import { getHeroSettings, writeSetting } from "@/lib/settings-server";

export const dynamic = "force-dynamic";

// Stays under Vercel's 4.5 MB request limit; the admin form resizes photos before upload.
const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export async function PUT(request: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  let fields: unknown;
  try { fields = JSON.parse(String(form.get("data") ?? "")); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const current = await getHeroSettings();
  let imageVersion = current.imageVersion;
  const media = (await getDb()).collection<{ _id: string; data: Binary; contentType: string; updatedAt: Date }>("media");

  const file = form.get("image");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP image." }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image is too large (max 4 MB)." }, { status: 400 });
    const data = new Binary(Buffer.from(await file.arrayBuffer()));
    imageVersion = Date.now();
    await media.updateOne({ _id: "hero" }, { $set: { data, contentType: file.type, updatedAt: new Date() } }, { upsert: true });
  } else if (form.get("resetImage") === "true") {
    await media.deleteOne({ _id: "hero" });
    imageVersion = 0;
  }

  const settings = normalizeHeroSettings({ ...(fields as object), imageVersion });
  await writeSetting("hero", settings);
  revalidateTag(HERO_TAG);
  return NextResponse.json({ ok: true, settings });
}
