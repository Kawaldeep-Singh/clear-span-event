import { Binary } from "mongodb";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { normalizePopupSettings, POPUP_TAG } from "@/lib/settings";
import { getPopupSettings, writeSetting } from "@/lib/settings-server";

export const dynamic = "force-dynamic";

const MAX_BYTES = 3 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export async function PUT(request: Request) {
  const denied = await requireAdmin(); if (denied) return denied;
  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const current = await getPopupSettings();
  let imageVersion = current.imageVersion;
  const media = (await getDb()).collection<{ _id: string; data: Binary; contentType: string; updatedAt: Date }>("media");

  const file = form.get("image");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP image." }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image is too large (max 3 MB)." }, { status: 400 });
    const data = new Binary(Buffer.from(await file.arrayBuffer()));
    imageVersion = Date.now();
    await media.updateOne({ _id: "popup" }, { $set: { data, contentType: file.type, updatedAt: new Date() } }, { upsert: true });
  } else if (form.get("removeImage") === "true") {
    await media.deleteOne({ _id: "popup" });
    imageVersion = 0;
  }

  const settings = normalizePopupSettings({
    enabled: form.get("enabled"), imageVersion, alt: form.get("alt"), title: form.get("title"), message: form.get("message"), link: form.get("link"), buttonText: form.get("buttonText"),
    delaySeconds: form.get("delaySeconds"), frequency: form.get("frequency"), startAt: form.get("startAt"), endAt: form.get("endAt")
  });
  if (settings.enabled && !settings.imageVersion) return NextResponse.json({ error: "Upload an image before turning the popup on." }, { status: 400 });

  await writeSetting("popup", settings);
  revalidateTag(POPUP_TAG);
  return NextResponse.json({ ok: true, settings });
}
