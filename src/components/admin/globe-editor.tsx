"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2, MapPin, Plus, RotateCcw, Search, Trash2, TriangleAlert } from "lucide-react";
import { CITIES, DEFAULT_GLOBE, MAX_GLOBE_PLACES, type GlobeData, type GlobePlace } from "@/lib/cms/globe-data";

type Row = { key: number; name: string; lat: string; lng: string };
type Suggestion = { name: string; label: string; lat: number; lng: number; local?: boolean };

const toRow = (p: GlobePlace, key: number): Row => ({ key, name: p.name, lat: String(p.lat), lng: String(p.lng) });
const input = "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm";

const valid = (r: Row) =>
  r.name.trim() !== "" && r.lat !== "" && r.lng !== "" && Number.isFinite(Number(r.lat)) && Number.isFinite(Number(r.lng)) && Math.abs(Number(r.lat)) <= 90 && Math.abs(Number(r.lng)) <= 180;

const localMatches = (q: string): Suggestion[] => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return CITIES.filter(([n]) => n.toLowerCase().includes(s))
    .sort((a, b) => Number(!a[0].toLowerCase().startsWith(s)) - Number(!b[0].toLowerCase().startsWith(s)))
    .slice(0, 5)
    .map(([name, lat, lng]) => ({ name, label: name, lat, lng, local: true }));
};

/** One place: type a name, pick from the suggestions (built-in cities instantly, any place in the world online). */
function PlaceField({ row, onChange, onRemove, showCoords }: { row: Row; onChange: (r: Row) => void; onRemove?: () => void; showCoords: boolean }) {
  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [typed, setTyped] = useState(false);
  const seq = useRef(0);

  // online search (debounced) once the admin types 3+ letters
  useEffect(() => {
    if (!typed || row.name.trim().length < 3) { setOnline([]); setLoading(false); return; }
    const id = ++seq.current;
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/admin/geocode?q=${encodeURIComponent(row.name.trim())}`);
        const data = (await res.json()) as Suggestion[];
        if (id === seq.current) setOnline(Array.isArray(data) ? data : []);
      } catch {
        if (id === seq.current) setOnline([]);
      } finally {
        if (id === seq.current) setLoading(false);
      }
    }, 450);
    return () => clearTimeout(t);
  }, [row.name, typed]);

  const local = typed ? localMatches(row.name) : [];
  const list = [...local, ...online.filter((o) => !local.some((l) => l.name === o.name && Math.abs(l.lat - o.lat) < 1 && Math.abs(l.lng - o.lng) < 1))];
  const ok = valid(row);

  const pick = (s: Suggestion) => {
    onChange({ ...row, name: s.name, lat: String(Number(s.lat.toFixed(4))), lng: String(Number(s.lng.toFixed(4))) });
    setTyped(false);
    setOnline([]);
    setOpen(false);
  };

  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          value={row.name}
          onChange={(e) => { setTyped(true); setOpen(true); onChange({ ...row, name: e.target.value, lat: "", lng: "" }); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Type a city or country, e.g. London"
          className={`${input} pl-9 pr-28`}
          aria-label="Place"
          autoComplete="off"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs">
          {loading ? <Loader2 className="size-4 animate-spin text-muted" /> : ok ? (
            <span className="inline-flex items-center gap-1 font-semibold text-green-700"><Check className="size-4" /> Location set</span>
          ) : row.name ? (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-700"><TriangleAlert className="size-4" /> Pick from list</span>
          ) : null}
        </span>

        {open && typed && row.name.trim().length >= 2 && (
          <ul className="absolute left-0 right-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-line bg-white py-1 shadow-xl">
            {list.map((s, i) => (
              <li key={`${s.name}-${s.lat}-${s.lng}-${i}`}>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(s)} className="flex w-full items-start gap-2 px-3 py-2 text-left text-sm hover:bg-brand/5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold-dark" />
                  <span><b className="font-semibold text-brand">{s.name}</b>{s.label !== s.name && <span className="block text-xs text-muted">{s.label}</span>}</span>
                </button>
              </li>
            ))}
            {!list.length && <li className="px-3 py-3 text-sm text-muted">{loading ? "Searching…" : "No match found — try another spelling or a nearby big city."}</li>}
          </ul>
        )}
      </div>

      {onRemove ? (
        <button type="button" onClick={onRemove} aria-label="Remove location" className="grid size-10 place-items-center rounded-lg border border-line text-muted hover:text-red-700">
          <Trash2 className="size-4" />
        </button>
      ) : <span className="hidden sm:block sm:size-10" />}

      {showCoords && (
        <div className="grid grid-cols-2 gap-2 sm:col-span-2">
          <input value={row.lat} onChange={(e) => onChange({ ...row, lat: e.target.value })} placeholder="Latitude" inputMode="decimal" className={input} aria-label="Latitude" />
          <input value={row.lng} onChange={(e) => onChange({ ...row, lng: e.target.value })} placeholder="Longitude" inputMode="decimal" className={input} aria-label="Longitude" />
        </div>
      )}
    </div>
  );
}

/** Lets the admin choose the home city and every destination drawn on the globe. Posts the result as JSON. */
export function GlobeEditor({ name, initial }: { name: string; initial: GlobeData }) {
  const [hub, setHub] = useState<Row>(() => toRow(initial.hub, 0));
  const [rows, setRows] = useState<Row[]>(() => initial.places.map((p, i) => toRow(p, i + 1)));
  const [next, setNext] = useState(initial.places.length + 1);
  const [advanced, setAdvanced] = useState(false);

  const json = JSON.stringify({
    hub: { name: hub.name.trim(), lat: Number(hub.lat), lng: Number(hub.lng) },
    places: rows.filter(valid).map((r) => ({ name: r.name.trim(), lat: Number(r.lat), lng: Number(r.lng) })),
  });
  const pending = rows.filter((r) => r.name.trim() && !valid(r)).length;

  return (
    <div className="space-y-5 sm:col-span-2">
      <input type="hidden" name={name} value={json} />

      <div>
        <h2 className="font-display text-2xl text-brand">Globe locations</h2>
        <p className="mt-1 text-sm text-muted">
          Planes fly from your home city to every destination below. Just <b>type a place name and click it in the list</b> — that’s it, the map position is filled in for you.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-background p-4">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
          <MapPin className="size-4" /> Home city (flights start here)
        </p>
        <PlaceField row={hub} onChange={setHub} showCoords={advanced} />
        {!valid(hub) && <p className="mt-2 text-sm font-medium text-red-700">Pick a place from the list — otherwise Karachi is used.</p>}
      </div>

      <div className="rounded-2xl border border-line bg-background p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-dark">Destinations ({rows.filter(valid).length} on the globe)</p>
        <div className="space-y-3">
          {rows.map((r) => (
            <PlaceField
              key={r.key}
              row={r}
              showCoords={advanced}
              onChange={(n) => setRows((x) => x.map((y) => (y.key === r.key ? n : y)))}
              onRemove={() => setRows((x) => x.filter((y) => y.key !== r.key))}
            />
          ))}
          {!rows.length && <p className="text-sm text-muted">No destinations — the globe will show only your home city.</p>}
        </div>
        {pending > 0 && (
          <p className="mt-3 text-sm font-medium text-amber-700">
            {pending} place{pending > 1 ? "s are" : " is"} not set yet — click a suggestion from the list under the box, otherwise {pending > 1 ? "they" : "it"} won’t appear on the globe.
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={rows.length >= MAX_GLOBE_PLACES}
            onClick={() => { setRows((x) => [...x, { key: next, name: "", lat: "", lng: "" }]); setNext(next + 1); }}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/5 disabled:opacity-50"
          >
            <Plus className="size-4" /> Add location
          </button>
          <button
            type="button"
            onClick={() => { setHub(toRow(DEFAULT_GLOBE.hub, 0)); setRows(DEFAULT_GLOBE.places.map((p, i) => toRow(p, i + 1))); setNext(DEFAULT_GLOBE.places.length + 1); }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-muted hover:text-brand"
          >
            <RotateCcw className="size-4" /> Reset to original
          </button>
          <button type="button" onClick={() => setAdvanced((a) => !a)} className="ml-auto text-xs font-semibold text-muted underline-offset-2 hover:text-brand hover:underline">
            {advanced ? "Hide" : "Advanced:"} {advanced ? "coordinates" : "edit coordinates manually"}
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">Up to {MAX_GLOBE_PLACES} locations. Remember to press “Save changes” below.</p>
      </div>
    </div>
  );
}
