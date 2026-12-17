import { photosCollection } from "@/lib/projects-server";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  if (!/^[0-9a-f-]{36}$/.test(params.id)) return new Response("Not found", { status: 404 });
  try {
    const doc = await (await photosCollection()).findOne({ _id: params.id });
    if (!doc) return new Response("Not found", { status: 404 });
    // A photo's id never gets different content, so it can be cached for a long time.
    return new Response(Buffer.from(doc.data.buffer), {
      headers: { "Content-Type": doc.contentType, "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" }
    });
  } catch {
    return new Response("Unavailable", { status: 503 });
  }
}
