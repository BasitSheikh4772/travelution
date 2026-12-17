"use client";

import { useState } from "react";
import { ArrowRight, Check, Info, ListChecks, MessageCircle, ShieldCheck } from "lucide-react";
import { FlagBackdrop } from "@/components/ui/flag-backdrop";
import { flagUrl } from "@/lib/flags";
import { Modal } from "@/components/ui/modal";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import type { InsuranceRule } from "@/lib/visa-data";

type View = { kind: "rule"; slug: string } | { kind: "quote"; destination?: string } | null;

const initials = (name: string) => name.replace(/\(.*\)/, "").replace(/[^A-Za-zÀ-ž ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function InsuranceExplorer({ rules, whatsapp }: { rules: InsuranceRule[]; whatsapp: string }) {
  const [view, setView] = useState<View>(null);
  const [last, setLast] = useState<NonNullable<View>>({ kind: "quote" });
  const open = (v: NonNullable<View>) => {
    setLast(v);
    setView(v);
  };

  const rule = last.kind === "rule" ? rules.find((r) => r.slug === last.slug) : undefined;
  const destinations = [...rules.map((r) => r.destination), "Other / not sure"];

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">Visa-ready cover</p>
          <h2 className="mt-3 font-display text-4xl font-medium text-brand sm:text-5xl">What each embassy asks for</h2>
          <p className="mt-3 text-muted">Select a destination to see its insurance rule, taken from the official visa checklists we work with.</p>
        </div>
        <button
          type="button"
          onClick={() => open({ kind: "quote" })}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(70,13,19,0.8)] transition hover:-translate-y-0.5"
        >
          <ShieldCheck className="size-4" /> Get an insurance quote
        </button>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rules.map((r) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => open({ kind: "rule", slug: r.slug })}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white text-left shadow-[0_10px_30px_-22px_rgba(70,13,19,0.5)] transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_60px_-28px_rgba(70,13,19,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <span className="relative block overflow-hidden bg-brand-deep px-6 pb-5 pt-6 text-white">
              <span aria-hidden className="absolute -right-8 -top-10 size-36 rounded-full bg-gold/30 blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(107,26,35,0.9),transparent_65%)]" />
              {flagUrl(r.destination) ? (
                <FlagBackdrop name={r.destination} className="inset-y-0 right-0 h-full w-3/5 transition duration-700 group-hover:scale-110 group-hover:opacity-60" />
              ) : (
                <ShieldCheck aria-hidden className="absolute -bottom-5 right-3 size-24 text-white/[0.07]" />
              )}
              <span className="relative inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">{r.headline}</span>
              <span className="relative mt-5 block font-display text-[1.6rem] font-medium leading-tight">{r.destination}</span>
            </span>
            <span className="flex flex-1 flex-col px-6 pb-5 pt-4">
              <span className="line-clamp-2 text-sm text-muted">{r.points[0]}</span>
              <span className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/6 px-3 py-1 text-xs font-medium text-brand">
                  <ListChecks className="size-3.5 text-gold-dark" /> {r.points.length} {r.points.length === 1 ? "requirement" : "requirements"}
                </span>
              </span>
              <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold uppercase tracking-wider text-brand">
                See the rule
                <span className="grid size-9 place-items-center rounded-full bg-gold-grad text-brand-deep transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="size-4" />
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <Modal
        open={!!view}
        onClose={() => setView(null)}
        size={last.kind === "quote" ? "md" : "lg"}
        title={rule ? `${rule.destination} insurance requirement` : "Insurance quote request"}
        header={
          <div>
            {rule && flagUrl(rule.destination) ? (
              <FlagBackdrop name={rule.destination} className="-bottom-6 -right-8 -top-6 w-3/5" />
            ) : (
              <span aria-hidden className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[9rem] font-semibold leading-none text-white/[0.06]">{rule ? initials(rule.destination) : "Q"}</span>
            )}
            <p className="relative inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
              {rule ? "Travel insurance · Requirement" : "Travel insurance · Quote"}
            </p>
            <p aria-hidden className="relative mt-3 font-display text-3xl font-medium leading-none sm:text-5xl">{rule ? rule.destination : "Get a quote"}</p>
            <p className="relative mt-2 text-sm text-white/70">{rule ? "What the embassy expects your policy to cover" : "Tell us about your trip and we’ll reply with options."}</p>
            {rule && (
              <div className="relative mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/10">
                  <ListChecks className="size-3.5 text-gold" /> {rule.points.length} {rule.points.length === 1 ? "requirement" : "requirements"}
                </span>
              </div>
            )}
          </div>
        }
        footer={
          rule ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => open({ kind: "quote", destination: rule.destination })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-grad animate-gradient px-6 py-3 text-sm font-semibold text-brand-deep shadow-[0_10px_30px_-12px_rgba(225,185,10,0.9)] transition hover:-translate-y-0.5 sm:w-auto"
              >
                <ShieldCheck className="size-4" /> Get a quote for {rule.destination.split(" (")[0]}
              </button>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold text-brand hover:text-brand-soft sm:ml-auto sm:flex-none sm:py-0">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">Prefer to chat? We reply on WhatsApp too.</span>
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-soft">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          )
        }
      >
        {rule ? (
          <div className="space-y-7">
            <div className="flex items-center gap-4 rounded-3xl bg-brand-deep p-5 text-white">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-grad text-brand-deep"><ShieldCheck className="size-7" /></span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Cover the embassy asks for</p>
                <p className="mt-1 font-display text-2xl leading-tight">{rule.headline}</p>
              </div>
            </div>

            <section className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_14px_36px_-28px_rgba(70,13,19,0.5)]">
              <header className="flex items-center gap-3 border-b border-line bg-brand/[0.04] px-5 py-3.5">
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-gold-grad text-xs font-bold text-brand-deep">01</span>
                <h3 className="flex-1 font-display text-lg text-brand">What the policy must include</h3>
              </header>
              <ul className="divide-y divide-line/70">
                {rule.points.map((p) => (
                  <li key={p} className="flex items-start gap-3.5 px-5 py-3.5 text-sm leading-relaxed">
                    <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-gold"><Check className="size-3" strokeWidth={3} /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </section>

            <p className="flex items-start gap-2.5 px-1 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-gold-dark" /> Embassy rules change. We confirm the current insurance requirement for your visa before we issue a policy.
            </p>
          </div>
        ) : (
          <EnquiryForm
            bare
            topic="Insurance quote"
            whatsapp={whatsapp}
            submitLabel="Request my quote"
            fields={[
              { name: "h1", label: "Your trip", type: "heading" },
              { name: "destination", label: "Destination", type: "select", options: destinations, required: true, defaultValue: last.kind === "quote" ? last.destination : undefined },
              { name: "tripType", label: "Trip type", type: "select", options: ["Leisure / tourism", "Business", "Family visit", "Study", "Other"], half: true },
              { name: "departure", label: "Departure date", type: "date", required: true, half: true },
              { name: "return", label: "Return date", type: "date", required: true, half: true },
              { name: "h2", label: "Travellers", type: "heading" },
              { name: "travellers", label: "Number of travellers", type: "number", required: true, half: true },
              { name: "ages", label: "Traveller ages", half: true },
              { name: "h3", label: "Your details", type: "heading" },
              { name: "name", label: "Full name", required: true, half: true },
              { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "notes", label: "Anything else? (visa country, pre-existing conditions…)", type: "textarea" },
            ]}
          />
        )}
      </Modal>
    </>
  );
}
