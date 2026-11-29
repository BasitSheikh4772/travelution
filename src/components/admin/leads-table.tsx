"use client";

import { useMemo, useState, useTransition } from "react";
import { ChevronLeft, ChevronRight, Download, Mail, MessageCircle, Phone, Search, Trash2, X } from "lucide-react";
import type { Lead } from "@/lib/cms/types";
import { deleteLead, setLeadRead } from "@/lib/cms/actions";

const PAGE = 20;
const ctl = "rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none transition focus:border-brand";
const fmt = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
const dayKey = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const detailsOf = (l: Lead) => (l.details?.length ? l.details : [{ label: "Message", value: l.message }]);

function toCsv(rows: Lead[]) {
  const labels = [...new Set(rows.flatMap((l) => (l.details ?? []).map((d) => d.label)))];
  const head = ["Reference", "Date", "Name", "Email", "Phone", "Topic / form", "Sent from", "Status", "Message", ...labels];
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = rows.map((l) =>
    [l.id.toUpperCase(), fmt(l.createdAt), l.name, l.email, l.phone, l.topic || "General", l.source ?? "", l.read ? "Read" : "New", l.message, ...labels.map((k) => l.details?.find((d) => d.label === k)?.value ?? "")]
      .map((v) => cell(String(v)))
      .join(","),
  );
  return "﻿" + [head.map(cell).join(","), ...lines].join("\r\n");
}

export function LeadsTable({ initial }: { initial: Lead[] }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("all");
  const [status, setStatus] = useState<"all" | "new" | "read">("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [, start] = useTransition();

  const topics = useMemo(() => [...new Set(rows.map((l) => l.topic || "General"))].sort(), [rows]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = rows.filter((l) => {
      if (topic !== "all" && (l.topic || "General") !== topic) return false;
      if (status === "new" && l.read) return false;
      if (status === "read" && !l.read) return false;
      const d = dayKey(l.createdAt);
      if (from && d < from) return false;
      if (to && d > to) return false;
      if (!needle) return true;
      const hay = [l.name, l.email, l.phone, l.topic, l.source, l.message, l.id, ...(l.details ?? []).map((x) => `${x.label} ${x.value}`)].join(" ").toLowerCase();
      return hay.includes(needle);
    });
    return sort === "newest" ? out : [...out].reverse();
  }, [rows, q, topic, status, from, to, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const cur = Math.min(page, pages - 1);
  const shown = filtered.slice(cur * PAGE, cur * PAGE + PAGE);
  const open = rows.find((l) => l.id === openId) ?? null;
  const unread = rows.filter((l) => !l.read).length;
  const hasFilters = q || topic !== "all" || status !== "all" || from || to;

  const reset = (fn: () => void) => { fn(); setPage(0); };

  function markRead(id: string, read: boolean) {
    setRows((r) => r.map((l) => (l.id === id ? { ...l, read } : l)));
    start(() => { void setLeadRead(id, read); });
  }
  function remove(id: string) {
    if (!confirm("Delete this enquiry? This cannot be undone.")) return;
    setRows((r) => r.filter((l) => l.id !== id));
    setOpenId(null);
    start(() => { void deleteLead(id); });
  }
  function view(l: Lead) {
    setOpenId(l.id);
    if (!l.read) markRead(l.id, true);
  }
  function exportCsv() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `travelution-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div>
      {/* summary */}
      <div className="mb-5 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-white px-4 py-1.5 ring-1 ring-line"><b className="text-brand">{rows.length}</b> total</span>
        <span className="rounded-full bg-white px-4 py-1.5 ring-1 ring-line"><b className="text-gold-dark">{unread}</b> new</span>
        <span className="rounded-full bg-white px-4 py-1.5 ring-1 ring-line"><b className="text-brand">{filtered.length}</b> shown</span>
      </div>

      {/* filters */}
      <div className="mb-4 grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-[minmax(220px,1fr)_auto_auto_auto_auto_auto]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => reset(() => setQ(e.target.value))} placeholder="Search name, email, phone, message…" className={`${ctl} w-full pl-9`} />
        </label>
        <select value={topic} onChange={(e) => reset(() => setTopic(e.target.value))} className={ctl} aria-label="Form / topic">
          <option value="all">All forms / topics</option>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={status} onChange={(e) => reset(() => setStatus(e.target.value as typeof status))} className={ctl} aria-label="Status">
          <option value="all">All status</option>
          <option value="new">New / unread</option>
          <option value="read">Read</option>
        </select>
        <input type="date" value={from} onChange={(e) => reset(() => setFrom(e.target.value))} className={ctl} aria-label="From date" title="From date" />
        <input type="date" value={to} onChange={(e) => reset(() => setTo(e.target.value))} className={ctl} aria-label="To date" title="To date" />
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className={ctl} aria-label="Sort">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <div className="flex flex-wrap items-center gap-3 md:col-span-6">
          <button onClick={exportCsv} disabled={!filtered.length} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:opacity-50">
            <Download className="size-4" /> Export {hasFilters ? "filtered" : "all"} ({filtered.length}) to CSV / Excel
          </button>
          {hasFilters && (
            <button onClick={() => { setQ(""); setTopic("all"); setStatus("all"); setFrom(""); setTo(""); setPage(0); }} className="text-sm font-semibold text-gold-dark hover:underline">Clear filters</button>
          )}
        </div>
      </div>

      {/* table */}
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-line bg-brand/[0.04] text-xs uppercase tracking-widest text-gold-dark">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Contact</th>
              <th className="px-4 py-3 font-semibold">Form / topic</th>
              <th className="px-4 py-3 font-semibold">Details</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {shown.map((l) => (
              <tr key={l.id} onClick={() => view(l)} className="cursor-pointer align-top transition hover:bg-brand/[0.04]">
                <td className="whitespace-nowrap px-4 py-3 text-xs text-muted">{fmt(l.createdAt)}</td>
                <td className="px-4 py-3">
                  <span className={l.read ? "font-medium" : "font-bold text-brand"}>
                    {!l.read && <span className="mr-2 inline-block size-2 rounded-full bg-gold align-middle" title="New" />}
                    {l.name}
                  </span>
                  <span className="block text-[11px] uppercase tracking-wider text-muted">#{l.id}</span>
                </td>
                <td className="px-4 py-3 text-xs"><span className="block">{l.email}</span><span className="text-muted">{l.phone || "—"}</span></td>
                <td className="px-4 py-3"><span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-dark">{l.topic || "General"}</span></td>
                <td className="max-w-xs px-4 py-3 text-xs text-muted"><span className="line-clamp-2">{detailsOf(l).map((d) => `${d.label}: ${d.value}`).join(" · ")}</span></td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-1.5">
                    <a href={`mailto:${l.email}`} title="Reply by email" className="rounded-lg border border-line p-2 text-brand transition hover:border-brand"><Mail className="size-3.5" /></a>
                    {l.phone && <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" title="WhatsApp" className="rounded-lg border border-line p-2 text-brand transition hover:border-brand"><MessageCircle className="size-3.5" /></a>}
                    <button onClick={() => remove(l.id)} title="Delete" className="rounded-lg border border-line p-2 text-red-700 transition hover:border-red-700"><Trash2 className="size-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!shown.length && (
              <tr><td colSpan={6} className="px-4 py-12 text-center text-muted">{rows.length ? "No enquiries match these filters." : "No enquiries yet."}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* pagination */}
      {pages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>Page {cur + 1} of {pages}</span>
          <div className="flex gap-2">
            <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 font-semibold text-brand disabled:opacity-40"><ChevronLeft className="size-4" /> Prev</button>
            <button disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)} className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 font-semibold text-brand disabled:opacity-40">Next <ChevronRight className="size-4" /></button>
          </div>
        </div>
      )}

      {/* detail drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setOpenId(null)}>
          <aside className="h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">{open.topic || "General"} · #{open.id}</p>
                <h2 className="mt-1 font-display text-3xl text-brand">{open.name}</h2>
                <p className="text-xs text-muted">{fmt(open.createdAt)}</p>
              </div>
              <button onClick={() => setOpenId(null)} aria-label="Close" className="rounded-lg border border-line p-2 text-brand"><X className="size-4" /></button>
            </div>

            <dl className="mt-6 divide-y divide-line rounded-2xl bg-brand/[0.04] px-4 text-sm">
              <Row k="Email" v={<a className="text-brand underline" href={`mailto:${open.email}`}>{open.email}</a>} />
              <Row k="Phone" v={open.phone ? <a className="text-brand underline" href={`tel:${open.phone}`}>{open.phone}</a> : "—"} />
              <Row k="Form / topic" v={open.topic || "General"} />
              {open.source && <Row k="Sent from page" v={<code className="text-xs">{open.source}</code>} />}
              {detailsOf(open).map((d) => <Row key={d.label} k={d.label} v={<span className="whitespace-pre-line">{d.value}</span>} />)}
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`mailto:${open.email}`} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-soft"><Mail className="size-4" /> Reply by email</a>
              {open.phone && <a href={`https://wa.me/${open.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand"><MessageCircle className="size-4" /> WhatsApp</a>}
              {open.phone && <a href={`tel:${open.phone}`} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-brand"><Phone className="size-4" /> Call</a>}
              <button onClick={() => markRead(open.id, !open.read)} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-brand">{open.read ? "Mark unread" : "Mark read"}</button>
              <button onClick={() => remove(open.id)} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-red-700"><Trash2 className="size-4" /> Delete</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 py-3">
      <dt className="text-xs font-semibold uppercase tracking-wider text-gold-dark">{k}</dt>
      <dd className="min-w-0 break-words">{v}</dd>
    </div>
  );
}
