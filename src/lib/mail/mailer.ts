import { promises as fs } from "node:fs";
import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";
import { DATA_DIR, UPLOAD_DIR } from "@/lib/cms/db";

/**
 * SMTP mailer. Configure in .env.local (see .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, ADMIN_NOTIFY_EMAIL
 * When SMTP_HOST is not set, nothing is sent — the rendered email is saved to
 * DATA_DIR/outbox/*.html so templates can be previewed locally.
 */
export type Mail = { to: string | string[]; subject: string; html: string; text: string; replyTo?: string };

const g = globalThis as unknown as { __tvMail?: Transporter };

export const smtpConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

function transport(): Transporter {
  const port = Number(process.env.SMTP_PORT || 465);
  g.__tvMail ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // the cPanel mail server can be slow to answer (8–12 s seen), so be generous
    connectionTimeout: 30_000,
    greetingTimeout: 30_000,
    socketTimeout: 45_000,
  });
  return g.__tvMail;
}

export const fromAddress = (name: string) => process.env.MAIL_FROM || `"${name}" <${process.env.SMTP_USER || "no-reply@localhost"}>`;
export const adminRecipients = (fallback: string) =>
  (process.env.ADMIN_NOTIFY_EMAIL || fallback).split(",").map((s) => s.trim()).filter(Boolean);

const DEFAULT_LOGO = () => path.join(/* turbopackIgnore: true */ process.cwd(), "public", "logo-light.png");

/** Logo file for emails: the one uploaded in Site settings (dark-background version), else the bundled default. */
async function logoSource(custom?: string): Promise<string> {
  if (custom?.startsWith("/media/")) {
    const rel = decodeURIComponent(custom.slice("/media/".length));
    for (const base of [UPLOAD_DIR, path.join(/* turbopackIgnore: true */ process.cwd(), "seed-media")]) {
      const p = path.resolve(base, rel);
      if (p.startsWith(base + path.sep) && (await fs.stat(p).catch(() => null))?.isFile()) return p;
    }
  } else if (custom && /^https?:\/\//.test(custom)) return custom;
  return DEFAULT_LOGO();
}

export async function sendMail(input: Mail, fromName: string, logoLight?: string): Promise<{ ok: boolean; mode: "smtp" | "outbox"; error?: string }> {
  // MAIL_TEST_TO: while testing, every email (customer + admin) goes to this one inbox instead.
  const testTo = process.env.MAIL_TEST_TO?.trim();
  const mail: Mail = testTo ? { ...input, to: testTo, subject: `[TEST → ${[input.to].flat().join(", ")}] ${input.subject}` } : input;

  if (!smtpConfigured()) {
    try {
      const src = await logoSource(logoLight);
      const logo = /^https?:/.test(src) ? undefined : (await fs.readFile(src).catch(() => null))?.toString("base64");
      if (logo) mail.html = mail.html.replace("cid:logo@travelution", `data:image/png;base64,${logo}`);
    } catch {}
    try {
      const dir = path.join(DATA_DIR, "outbox");
      await fs.mkdir(dir, { recursive: true });
      const to = [mail.to].flat().join(",").replace(/[^\w@.,+-]/g, "_");
      await fs.writeFile(path.join(dir, `${new Date().toISOString().replace(/[:.]/g, "-")}__${to}.html`), `<!-- subject: ${mail.subject} -->\n${mail.html}`);
    } catch {}
    console.warn(`[mail] SMTP not configured — saved "${mail.subject}" to ${path.join(DATA_DIR, "outbox")}`);
    return { ok: true, mode: "outbox" };
  }
  let last = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      // logo is attached inline (cid) so it shows even on localhost / when the site isn't public yet
      await transport().sendMail({
        from: fromAddress(fromName),
        ...mail,
        attachments: [{ filename: "logo.png", path: await logoSource(logoLight), cid: "logo@travelution", contentDisposition: "inline" }],
      });
      return { ok: true, mode: "smtp" };
    } catch (e) {
      last = (e as Error).message;
      console.error(`[mail] send attempt ${attempt} failed:`, last);
      g.__tvMail = undefined; // fresh connection for the retry
    }
  }
  return { ok: false, mode: "smtp", error: last };
}
