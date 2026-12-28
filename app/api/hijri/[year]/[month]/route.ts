import type { HijriMonth } from "@/lib/hijri";

// Islamic Network's calendar API. Only a month and a year are ever sent to it.
const API = "https://api.aladhan.com/v1/gToHCalendar";
const DAY_IN_SECONDS = 86_400;

interface ApiDay {
  gregorian: { date: string };
  hijri: { day: string; year: string; month: { ar: string; en: string } };
}

/** Hijri dates for one Gregorian month, keyed by YYYY-MM-DD. */
export async function GET(_request: Request, { params }: { params: Promise<{ year: string; month: string }> }) {
  const { year, month } = await params;
  // The API's calendar covers these years.
  const valid = /^\d{4}$/.test(year) && Number(year) >= 1938 && Number(year) <= 2076 && /^(0[1-9]|1[0-2])$/.test(month);
  if (!valid) return Response.json({ error: "Unknown month" }, { status: 404 });

  try {
    const response = await fetch(`${API}/${Number(month)}/${year}`, {
      next: { revalidate: DAY_IN_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Calendar API answered ${response.status}`);
    const { data } = (await response.json()) as { data: ApiDay[] };
    const days: HijriMonth = {};
    for (const { gregorian, hijri } of data) {
      const iso = gregorian.date.split("-").reverse().join("-");
      days[iso] = { day: Number(hijri.day), month: { ar: hijri.month.ar, en: hijri.month.en }, year: Number(hijri.year) };
    }
    return Response.json(days, { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch (error) {
    console.error("Hijri calendar:", error);
    return Response.json({ error: "Calendar unavailable" }, { status: 502 });
  }
}
