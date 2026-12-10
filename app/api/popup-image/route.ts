import type { Binary } from "mongodb";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const doc = await (await getDb()).collection<{ _id: string; data: Binary; contentType: string }>("media").findOne({ _id: "popup" });
    if (!doc) return new Response("Not found", { status: 404 });
    // The URL carries ?v=<upload time>, so each upload gets a fresh URL and can be cached for a long time.
    return new Response(Buffer.from(doc.data.buffer), {
      headers: { "Content-Type": doc.contentType, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" }
    });
  } catch {
    return new Response("Unavailable", { status: 503 });
  }
}
