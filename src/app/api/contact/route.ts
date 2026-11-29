import { NextRequest, NextResponse, after } from "next/server";
import { mutateDb, readDb } from "@/lib/cms/db";
import type { Lead } from "@/lib/cms/types";
import { adminRecipients, sendMail } from "@/lib/mail/mailer";
import { adminEmail, customerEmail } from "@/lib/mail/templates";

const hits = new Map<string, number[]>();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Website form endpoint (contact, Hajj, design-your-trip …):
 *  1. saves the lead (shows in /admin/enquiries + dashboard stats)
 *  2. emails the visitor a confirmation and the team a notification (SMTP)
 */
export async function POST(req: NextRequest) {
  const raw = (await req.json().catch(() => null)) as (Record<string, string> & { details?: { label?: string; value?: string }[] }) | null;
  const body = raw as Record<string, string> | null;
  const rawDetails = raw?.details;
  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json({ ok: false, message: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!EMAIL_RE.test(String(body.email).trim())) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 8) return NextResponse.json({ ok: false, message: "Too many messages — please WhatsApp or call us." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  const lead: Lead = {
    id: crypto.randomUUID().slice(0, 8),
    createdAt: new Date().toISOString(),
    topic: clip(body.topic, 120),
    name: clip(body.name, 120),
    email: clip(body.email, 160),
    phone: clip(body.phone, 60),
    message: clip(body.message, 6000),
    read: false,
    source: clip(body.source, 250),
    details: (Array.isArray(rawDetails) ? rawDetails : [])
      .slice(0, 40)
      .map((d) => ({ label: clip(d?.label, 80), value: clip(d?.value, 2000) }))
      .filter((d) => d.label && d.value),
  };

  let total = 1;
  await mutateDb((db) => {
    db.leads.unshift(lead);
    db.leads = db.leads.slice(0, 2000);
    total = db.leads.length;
  }, ["leads"]);

  // The lead is already saved. Emails go out after the response is sent, so a slow SMTP
  // server never keeps the visitor waiting (and a mail failure never fails the form).
  after(async () => {
    try {
      const { settings } = await readDb(["settings"]);
      const toUser = customerEmail(lead, settings);
      const toAdmin = adminEmail(lead, settings, total);
      // one at a time: the cPanel mail server drops parallel connections (admin first = most important)
      const admin = await sendMail({ to: adminRecipients(settings.email), replyTo: lead.email, ...toAdmin }, settings.name, settings.logoLight);
      const customer = await sendMail({ to: lead.email, ...toUser }, settings.name, settings.logoLight);
      console.log(`[contact] lead ${lead.id} emails: admin=${admin.ok ? "sent" : "FAILED"} customer=${customer.ok ? "sent" : "FAILED"}`);
    } catch (e) {
      console.error("[contact] email step failed:", (e as Error).message);
    }
  });

  return NextResponse.json({ ok: true });
}
