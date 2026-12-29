import { readData } from "@/lib/server/data";

export const dynamic = "force-dynamic";

/** Everything the screens show. */
export async function GET() {
  try {
    return Response.json(await readData(), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Database:", error);
    return Response.json({ error: "Database unavailable" }, { status: 502 });
  }
}
