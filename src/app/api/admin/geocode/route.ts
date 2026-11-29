import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/cms/auth";

type Hit = {
  display_name?: string;
  name?: string;
  lat: string;
  lon: string;
  addresstype?: string;
  address?: Record<string, string>;
};

/**
 * Admin-only place search for the globe editor (OpenStreetMap Nominatim).
 * Only the typed place name is sent. Results: [{ name, label, lat, lng }].
 */
export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 80);
  if (q.length < 2) return NextResponse.json([]);

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&addressdetails=1&accept-language=en&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "TravelutionAdminPlaceSearch/1.0", Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return NextResponse.json([], { status: 200 });
    const hits = (await res.json()) as Hit[];
    const seen = new Set<string>();
    const out = hits
      .map((h) => {
        const a = h.address ?? {};
        const name = a.city || a.town || a.village || a.state || a.country || h.name || q;
        return { name: name.slice(0, 40), label: (h.display_name ?? name).slice(0, 90), lat: Number(h.lat), lng: Number(h.lon) };
      })
      .filter((h) => Number.isFinite(h.lat) && Number.isFinite(h.lng))
      .filter((h) => {
        const k = `${h.name}|${h.lat.toFixed(1)}|${h.lng.toFixed(1)}`;
        return seen.has(k) ? false : (seen.add(k), true);
      });
    return NextResponse.json(out);
  } catch {
    return NextResponse.json([]);
  }
}
