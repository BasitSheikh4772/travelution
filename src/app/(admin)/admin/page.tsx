import { connection } from "next/server";
import Link from "next/link";
import { ALL_KEYS, readDb } from "@/lib/cms/db";
import { PageTitle, btn } from "@/components/admin/shell";

// Per-request admin screen: skip instant-navigation validation (dev overlay insight)
export const instant = false;

export default async function Dashboard() {
  await connection(); // admin screens always render per request
  const db = await readDb(ALL_KEYS);
  const unread = db.leads.filter((l) => !l.read).length;
  const stats = [
    { href: "/admin/reviews", label: "Video reviews", n: db.reviews.length, sub: `${db.reviews.filter((r) => r.published).length} visible` },
    { href: "/admin/trips", label: "Tour packages", n: db.trips.length, sub: `${db.trips.filter((r) => r.published).length} visible` },
    { href: "/admin/destinations", label: "Destinations", n: db.destinations.length, sub: `${db.destinations.filter((r) => r.published).length} visible` },
    { href: "/admin/visas", label: "Visa guides", n: db.visas.length, sub: "PDF downloads" },
    { href: "/admin/enquiries", label: "Enquiries", n: db.leads.length, sub: unread ? `${unread} new` : "none new" },
  ];
  const t0 = Date.now();
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const within = (days: number) => db.leads.filter((l) => t0 - new Date(l.createdAt).getTime() < days * 86_400_000).length;
  const leadStats = [
    { label: "Total leads", n: db.leads.length },
    { label: "New / unread", n: unread },
    { label: "Today", n: db.leads.filter((l) => new Date(l.createdAt).getTime() >= startOfToday).length },
    { label: "Last 7 days", n: within(7) },
    { label: "Last 30 days", n: within(30) },
  ];
  const topicCount = new Map<string, number>();
  for (const l of db.leads) topicCount.set(l.topic || "General", (topicCount.get(l.topic || "General") ?? 0) + 1);
  const byTopic = [...topicCount.entries()].sort((a, b) => b[1] - a[1]);
  return (
    <>
      <PageTitle title="Dashboard" sub="Everything on the website is edited from here. Changes go live immediately." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((s) => (
          <Link key={s.href} href={s.href} className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">{s.label}</p>
            <p className="mt-2 font-display text-4xl text-brand">{s.n}</p>
            <p className="text-sm text-muted">{s.sub}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl text-brand">Website leads</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {leadStats.map((s) => (
          <Link key={s.label} href="/admin/enquiries" className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">{s.label}</p>
            <p className="mt-2 font-display text-4xl text-brand">{s.n}</p>
          </Link>
        ))}
      </div>
      {byTopic.length > 0 && (
        <div className="mt-4 rounded-2xl border border-line bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Leads by form / topic</p>
          <ul className="mt-3 space-y-2">
            {byTopic.map(([topic, n]) => (
              <li key={topic} className="flex items-center gap-3 text-sm">
                <span className="w-44 shrink-0 truncate">{topic}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-brand/10"><span className="block h-full rounded-full bg-gold" style={{ width: `${(n / byTopic[0][1]) * 100}%` }} /></span>
                <b className="w-8 text-right text-brand">{n}</b>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link className={btn} href="/admin/reviews/new">+ Add review video</Link>
        <Link className={btn} href="/admin/trips/new">+ Add tour package</Link>
        <Link className={btn} href="/admin/pages">Edit page text</Link>
      </div>

      <h2 className="mt-12 font-display text-2xl text-brand">Latest enquiries</h2>
      <div className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {db.leads.slice(0, 5).map((l) => (
          <Link key={l.id} href="/admin/enquiries" className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm hover:bg-brand/5">
            <span className="min-w-0"><b className={l.read ? "font-medium" : "font-bold text-brand"}>{l.name}</b> <span className="text-muted">— {l.topic || "General"}</span></span>
            <time className="shrink-0 text-xs text-muted">{new Date(l.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</time>
          </Link>
        ))}
        {!db.leads.length && <p className="px-5 py-6 text-sm text-muted">No enquiries yet. Messages sent from the website contact and enquiry forms appear here.</p>}
      </div>
    </>
  );
}
