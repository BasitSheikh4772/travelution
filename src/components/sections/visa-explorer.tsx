"use client";

import { useMemo, useRef, useState } from "react";
import { FlagBackdrop } from "@/components/ui/flag-backdrop";
import { flagUrl } from "@/lib/flags";
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Download, FileText, Info, Layers, Lightbulb, ListChecks, MapPin, MessageCircle, Search, Send, ShieldAlert, Wallet } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { VISA_DISCLAIMER, type VisaCountry } from "@/lib/visa-data";
import type { VisaGuide } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

const REGIONS = ["All", "Europe", "Asia", "Africa", "Americas", "Oceania"] as const;

const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const initials = (name: string) => name.replace(/[^A-Za-zÀ-ž ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function VisaExplorer({ countries: base, guides, whatsapp }: { countries: VisaCountry[]; guides: VisaGuide[]; whatsapp: string }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Admin "Visa guides": a guide for a country we already have joins that popup's downloads;
  // every other guide becomes its own card that previews the PDF.
  const { countries, extras } = useMemo(() => {
    const bySlug = new Map(base.map((c) => [c.slug, c]));
    const extra = new Map<string, VisaCountry["files"]>();
    const loose: VisaGuide[] = [];
    for (const g of guides) {
      const hit = bySlug.get(slugify(g.country));
      if (hit) extra.set(hit.slug, [...(extra.get(hit.slug) ?? []), { label: "Travelution visa guide (PDF)", file: g.file }]);
      else loose.push(g);
    }
    return {
      countries: base.map((c) => ({ ...c, files: [...c.files, ...(extra.get(c.slug) ?? []).filter((f) => !c.files.some((x) => x.file === f.file))] })),
      extras: loose,
    };
  }, [base, guides]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const a = countries
      .filter((c) => (region === "All" || c.region === region) && (!q || `${c.name} ${c.blurb}`.toLowerCase().includes(q)))
      .map((c) => ({ kind: "country" as const, key: c.slug, name: c.name, blurb: c.blurb, region: c.region as string, href: "", country: c }));
    // an admin guide with no written content yet: the card simply downloads the PDF
    const b = region !== "All" ? [] : extras
      .filter((g) => !q || g.country.toLowerCase().includes(q))
      .map((g) => ({ kind: "pdf" as const, key: g.id, name: g.country, blurb: "Visa guidelines", region: "Guide", href: g.file, country: null }));
    return [...a, ...b].sort((x, y) => x.name.localeCompare(y.name));
  }, [countries, extras, query, region]);

  const current = countries.find((c) => c.slug === openSlug) ?? null;

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a country…"
            aria-label="Search visa requirements by country"
            className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              aria-pressed={region === r}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition",
                region === r ? "border-brand bg-brand text-white" : "border-line bg-white text-brand hover:border-brand",
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="mt-16 text-center text-muted">No country matches “{query}”. We handle many more destinations — just ask.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <CountryCard
              key={`${c.kind}-${c.key}`}
              name={c.name}
              blurb={c.blurb}
              region={c.region}
              country={c.country}
              href={c.href}
              onOpen={() => setOpenSlug(c.key)}
            />
          ))}
        </div>
      )}

      <VisaModal country={current} onClose={() => setOpenSlug(null)} whatsapp={whatsapp} />
    </>
  );
}

function FlagBadge({ name, className }: { name: string; className?: string }) {
  const src = flagUrl(name);
  if (!src) return <span aria-hidden className={cn("select-none font-display font-semibold leading-none text-white/[0.07]", className)}>{initials(name)}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img aria-hidden src={src} alt="" loading="lazy" className={cn("rounded-lg object-cover shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] ring-2 ring-white/25", className)} />;
}

/** Card header artwork: the flag fading into the maroon, plus a round flag badge. */
function FlagScene({ name }: { name: string }) {
  const big = flagUrl(name, 320);
  if (!big) return <FlagBadge name={name} className="absolute -bottom-6 right-3 text-[6.5rem]" />;
  const mask = "linear-gradient(to left, black 10%, transparent 95%)";
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img aria-hidden src={big} alt="" loading="lazy" style={{ maskImage: mask, WebkitMaskImage: mask }} className="absolute inset-y-0 right-0 h-full w-3/5 object-cover opacity-45 saturate-125 transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
    </>
  );
}

function factIcon(label: string) {
  const l = label.toLowerCase();
  if (/process|apply|submit|time|hours|issuance|weeks/.test(l)) return Clock;
  if (/where|consulate|lodged|embassy|apply to|valid in/.test(l)) return MapPin;
  if (/fee|bank|balance|funds|money|insurance|statement/.test(l)) return Wallet;
  if (/passport|photo|police|format|bookings/.test(l)) return BookOpen;
  return Info;
}

function VisaModal({ country, onClose, whatsapp }: { country: VisaCountry | null; onClose: () => void; whatsapp: string }) {
  const [view, setView] = useState<"guide" | "apply">("guide");
  const [cat, setCat] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const files = useRef<HTMLDivElement>(null);

  // keep the last country mounted while the close animation runs
  const [shown, setShown] = useState(country);
  if (country && country !== shown) {
    setShown(country);
    setCat(0);
    setView("guide");
  }
  const c = country ?? shown;

  if (!c) return null;
  const category = c.categories[Math.min(cat, c.categories.length - 1)];
  const sections = [...(c.common ?? []), ...category.sections];
  const keyOf = (s: number, i: number) => `${c.slug}:${category.id}:${s}:${i}`;
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  const ticked = sections.reduce((n, s, si) => n + s.items.filter((_, i) => done[keyOf(si, i)]).length, 0);
  const facts = c.facts.filter((f) => !(c.processing && f.label === "Processing time"));
  const pct = total ? Math.round((ticked / total) * 100) : 0;

  const close = () => {
    onClose();
    setTimeout(() => setView("guide"), 300);
  };

  return (
    <Modal
      open={!!country}
      onClose={close}
      title={`${c.name} visa requirements`}
      header={
        <div>
          <FlagBackdrop name={c.name} className="-bottom-6 -right-8 -top-6 w-3/5" />
          <p className="relative inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            {view === "apply" ? "Apply with Travelution" : `${c.region} · Visa requirements`}
          </p>
          <p aria-hidden className="relative mt-3 font-display text-3xl font-medium leading-none sm:text-5xl">{c.name}</p>
          <p className="relative mt-2 text-sm text-white/70">{c.blurb}</p>
          {view === "guide" && (
            <div className="relative mt-4 flex flex-wrap gap-2">
              {[
                { icon: ListChecks, text: `${total} documents` },
                ...(c.categories.length > 1 ? [{ icon: Layers, text: `${c.categories.length} visa types` }] : []),
                ...(c.processing ? [{ icon: Clock, text: c.processing }] : []),
              ].map((x) => (
                <span key={x.text} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/10">
                  <x.icon className="size-3.5 text-gold" /> {x.text}
                </span>
              ))}
            </div>
          )}
        </div>
      }
      footer={
        view === "guide" ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setView("apply")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-grad animate-gradient px-6 py-3 text-sm font-semibold text-brand-deep shadow-[0_10px_30px_-12px_rgba(225,185,10,0.9)] transition hover:-translate-y-0.5 sm:w-auto"
            >
              <Send className="size-4" /> Apply with Travelution
            </button>
            {c.files.length === 0 ? null : c.files.length === 1 ? (
              <a href={c.files[0].file} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-brand transition hover:border-brand sm:flex-none">
                <Download className="size-4" /> Download PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={() => files.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-brand transition hover:border-brand sm:flex-none"
              >
                <Download className="size-4" /> Checklists ({c.files.length})
              </button>
            )}
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold text-brand hover:text-brand-soft sm:ml-auto sm:flex-none sm:py-0">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        ) : (
          <button type="button" onClick={() => setView("guide")} className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-soft">
            <ArrowLeft className="size-4" /> Back to requirements
          </button>
        )
      }
    >
      {view === "apply" ? (
        <div>
          <p className="mb-6 text-sm text-muted">Tell us a little about your trip and a visa consultant will contact you with the exact document list for your case.</p>
          <EnquiryForm
            bare
            topic={`Visa — ${c.name}`}
            whatsapp={whatsapp}
            submitLabel="Send visa enquiry"
            fields={[
              { name: "h1", label: "Your details", type: "heading" },
              { name: "name", label: "Full name", required: true, half: true },
              { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "h2", label: "Your trip", type: "heading" },
              { name: "country", label: "Destination", defaultValue: c.name, half: true },
              { name: "visaType", label: "Visa type", type: "select", options: c.categories.map((x) => x.label), defaultValue: category.label, half: true },
              { name: "travelDate", label: "Planned travel date", type: "date", half: true },
              { name: "travellers", label: "Number of travellers", type: "number", half: true },
              { name: "notes", label: "Anything else we should know?", type: "textarea" },
            ]}
          />
        </div>
      ) : (
        <div className="space-y-7">
          {c.categories.length > 1 && (
            <div role="tablist" aria-label="Visa type" className="-mx-1 flex gap-1 overflow-x-auto rounded-2xl bg-brand/[0.07] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {c.categories.map((x, i) => (
                <button
                  key={x.id}
                  role="tab"
                  type="button"
                  aria-selected={i === cat}
                  onClick={() => setCat(i)}
                  className={cn(
                    "shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
                    i === cat ? "bg-white text-brand shadow-[0_6px_16px_-8px_rgba(70,13,19,0.6)]" : "text-brand/60 hover:text-brand",
                  )}
                >
                  {x.label}
                </button>
              ))}
            </div>
          )}

          {facts.length > 0 && (
            <dl className="grid gap-3 sm:grid-cols-2">
              {facts.map((f) => {
                const Icon = factIcon(f.label);
                return (
                  <div key={f.label} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-gold"><Icon className="size-[18px]" /></span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">{f.label}</dt>
                      <dd className="mt-0.5 text-sm leading-snug text-foreground">{f.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          )}

          {category.intro && (
            <p className="flex items-start gap-3 rounded-2xl bg-brand/[0.06] px-4 py-3.5 text-sm leading-relaxed text-brand">
              <Info className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {category.intro}
            </p>
          )}

          <div className="sticky -top-6 z-10 -mx-6 bg-background px-6 py-3 shadow-[0_10px_16px_-14px_rgba(70,13,19,0.35)] sm:-mx-8 sm:px-8">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-brand">{pct === 100 ? "All documents ready — send us your file" : "Tick documents as you collect them"}</span>
              <span aria-live="polite" className="rounded-full bg-brand px-2.5 py-0.5 font-semibold text-gold">{ticked} / {total}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-gold-grad transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {sections.map((s, si) => {
            const n = s.items.filter((_, i) => done[keyOf(si, i)]).length;
            const all = n === s.items.length;
            return (
              <section key={`${category.id}-${s.title}-${si}`} className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_14px_36px_-28px_rgba(70,13,19,0.5)]">
                <header className="flex items-center gap-3 border-b border-line bg-brand/[0.04] px-5 py-3.5">
                  <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold transition", all ? "bg-brand text-gold" : "bg-gold-grad text-brand-deep")}>
                    {all ? <Check className="size-4" /> : String(si + 1).padStart(2, "0")}
                  </span>
                  <h3 className="min-w-0 flex-1 font-display text-lg leading-snug text-brand">{s.title}</h3>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-muted ring-1 ring-line">{n}/{s.items.length}</span>
                </header>
                <ul className="divide-y divide-line/70">
                  {s.items.map((item, i) => {
                    const k = keyOf(si, i);
                    const on = !!done[k];
                    return (
                      <li key={k}>
                        <label className={cn("flex cursor-pointer items-start gap-3.5 px-5 py-3.5 text-sm leading-relaxed transition hover:bg-gold/[0.07]", on && "bg-brand/[0.03]")}>
                          <input type="checkbox" checked={on} onChange={() => setDone((d) => ({ ...d, [k]: !d[k] }))} className="peer sr-only" />
                          <span aria-hidden className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2", on ? "border-brand bg-brand text-gold" : "border-brand/25 bg-white")}>
                            {on && <Check className="size-3" strokeWidth={3} />}
                          </span>
                          <span className={cn("transition", on && "text-muted line-through decoration-brand/25")}>{item}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          {c.notes.length > 0 && (
            <section className="rounded-3xl bg-brand-deep p-5 text-white">
              <h3 className="flex items-center gap-2 font-display text-lg text-gold"><Lightbulb className="size-5" /> Good to know</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/80 marker:text-gold">
                {c.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </section>
          )}

          {c.files.length > 1 && (
            <div ref={files}>
              <h3 className="font-display text-lg text-brand">Download the original checklists</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {c.files.map((f) => (
                  <li key={f.file}>
                    <a href={f.file} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-medium text-brand transition hover:border-brand hover:shadow-[0_12px_28px_-20px_rgba(70,13,19,0.7)]">
                      <FileText className="size-4 shrink-0 text-gold-dark" /> <span className="min-w-0 flex-1">{f.label}</span>
                      <Download className="size-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="flex items-start gap-2.5 px-1 text-xs leading-relaxed text-muted">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {VISA_DISCLAIMER}
          </p>
        </div>
      )}
    </Modal>
  );
}

function CountryCard({ name, blurb, region, country, href, onOpen }: { name: string; blurb: string; region: string; country: VisaCountry | null; href: string; onOpen: () => void }) {
  const docs = country ? [...(country.common ?? []), ...country.categories[0].sections].reduce((n, x) => n + x.items.length, 0) : 0;
  const chips = country
    ? [
        { icon: ListChecks, text: `${docs} documents` },
        ...(country.categories.length > 1 ? [{ icon: Layers, text: `${country.categories.length} visa types` }] : []),
        ...(country.processing ? [{ icon: Clock, text: country.processing }] : []),
      ]
    : [{ icon: FileText, text: "PDF guide" }];

  const body = (
    <>
      <span className="relative block overflow-hidden bg-brand-deep px-6 pb-5 pt-6 text-white">
        <span aria-hidden className="absolute -right-8 -top-10 size-36 rounded-full bg-gold/30 blur-2xl transition-transform duration-700 group-hover:scale-125" />
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(107,26,35,0.9),transparent_65%)]" />
        <FlagScene name={name} />
        <span className="relative inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">{region}</span>
        <span className="relative mt-5 block font-display text-[1.7rem] font-medium leading-tight">{name}</span>
      </span>
      <span className="flex flex-1 flex-col px-6 pb-5 pt-4">
        <span className="text-sm text-muted">{blurb}</span>
        <span className="mt-4 flex flex-wrap gap-2">
          {chips.map((ch) => (
            <span key={ch.text} className="inline-flex items-center gap-1.5 rounded-full bg-brand/6 px-3 py-1 text-xs font-medium text-brand">
              <ch.icon className="size-3.5 text-gold-dark" /> {ch.text}
            </span>
          ))}
        </span>
        <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold uppercase tracking-wider text-brand">
          {country ? "View requirements" : "Download guidelines"}
          <span className="grid size-9 place-items-center rounded-full bg-gold-grad text-brand-deep transition-transform duration-300 group-hover:translate-x-1">
            {country ? <ArrowRight className="size-4" /> : <Download className="size-4" />}
          </span>
        </span>
      </span>
    </>
  );
  const cls =
    "group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white text-left shadow-[0_10px_30px_-22px_rgba(70,13,19,0.5)] transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_60px_-28px_rgba(70,13,19,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return country ? (
    <button type="button" onClick={onOpen} className={cls}>{body}</button>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{body}</a>
  );
}
