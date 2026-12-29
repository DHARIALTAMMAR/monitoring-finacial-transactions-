import { BUCKET, database } from "@/lib/server/supabase";

const LINK_SECONDS = 60;

/** Opens an attached file through a link that works for one minute. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return new Response("Not found", { status: 404 });
  try {
    const db = await database();
    const { data: row, error } = await db.from("claim_documents").select("file_path").eq("id", Number(id)).maybeSingle();
    if (error) throw error;
    if (!row) return new Response("Not found", { status: 404 });
    const link = await db.storage.from(BUCKET).createSignedUrl(row.file_path, LINK_SECONDS);
    if (link.error) return new Response("Not found", { status: 404 });
    return new Response(null, { status: 307, headers: { Location: link.data.signedUrl, "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Document:", error);
    return new Response("Storage unavailable", { status: 502 });
  }
}
