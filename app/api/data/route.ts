import { readData } from "@/lib/server/data";
import { SignedOut } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

/** Everything the screens show. */
export async function GET() {
  try {
    return Response.json(await readData(), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof SignedOut) return Response.json({ error: "Not signed in" }, { status: 401 });
    console.error("Database:", error);
    return Response.json({ error: "Database unavailable" }, { status: 502 });
  }
}
