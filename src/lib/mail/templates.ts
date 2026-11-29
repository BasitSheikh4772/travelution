/**
 * Branded HTML emails (table layout + inline styles so they render in Gmail/Outlook/Apple Mail).
 *  - customerEmail: "we got your enquiry" confirmation sent to the visitor
 *  - adminEmail:    new-lead notification sent to the Travelution team
 */
import type { Lead, SiteInfo } from "@/lib/cms/types";

const C = { brand: "#460d13", deep: "#2a070b", gold: "#e1b90a", goldDark: "#9a7410", bg: "#fbf7f0", muted: "#6f6266", line: "#eadfd6" };
const FONT = "'Segoe UI',Helvetica,Arial,sans-serif";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

function shell(opts: { preheader: string; title: string; body: string; site: SiteInfo }) {
  const { site } = opts;
  const url = siteUrl();
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(opts.title)}</title></head>
<body style="margin:0;padding:0;background:${C.bg};font-family:${FONT};color:#2b2123;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:28px 12px;">
<tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid ${C.line};">
    <tr><td style="background:${C.brand};padding:28px 32px;text-align:center;">
      <img src="cid:logo@travelution" alt="${esc(site.name)}" height="44" style="height:44px;max-width:220px;display:inline-block;border:0;">
      <div style="height:3px;width:56px;background:${C.gold};margin:16px auto 0;border-radius:2px;"></div>
    </td></tr>
    <tr><td style="padding:34px 32px 8px;">${opts.body}</td></tr>
    <tr><td style="padding:8px 32px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line};"><tr><td style="padding-top:20px;font-size:13px;line-height:1.7;color:${C.muted};">
        <strong style="color:${C.brand};">${esc(site.name)}</strong><br>
        ${esc(site.address)}<br>
        Call: <a href="tel:${esc(site.phone.replace(/[^+\d]/g, ""))}" style="color:${C.brand};text-decoration:none;">${esc(site.phone)}</a>
        &nbsp;·&nbsp; WhatsApp: <a href="https://wa.me/${esc(site.whatsapp)}" style="color:${C.brand};text-decoration:none;">chat now</a><br>
        <a href="${url}" style="color:${C.goldDark};text-decoration:none;">${url.replace(/^https?:\/\//, "")}</a>
      </td></tr></table>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

const row = (label: string, value: string) =>
  value
    ? `<tr><td style="padding:10px 0;border-bottom:1px solid ${C.line};font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${C.goldDark};width:130px;vertical-align:top;font-weight:600;">${esc(label)}</td>
       <td style="padding:10px 0;border-bottom:1px solid ${C.line};font-size:14px;color:#2b2123;vertical-align:top;">${value}</td></tr>`
    : "";

const detailRows = (lead: Lead) =>
  lead.details?.length ? lead.details.map((d) => row(d.label, nl2br(d.value))).join("") : row("Message", nl2br(lead.message));

const textDetails = (lead: Lead) => (lead.details?.length ? lead.details.map((d) => `${d.label}: ${d.value}`).join("\n") : lead.message);

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;background:${C.gold};color:${C.deep};font-weight:700;font-size:14px;text-decoration:none;padding:13px 28px;border-radius:999px;">${esc(label)}</a>`;

export function customerEmail(lead: Lead, site: SiteInfo) {
  const first = esc(lead.name.trim().split(/\s+/)[0] || "there");
  const body = `
    <h1 style="margin:0 0 6px;font-size:26px;line-height:1.25;color:${C.brand};font-family:Georgia,'Times New Roman',serif;">Thank you, ${first} — we’ve got your enquiry.</h1>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#4a3d40;">One of our travel consultants will review your request and get back to you shortly — usually within one working day. Here’s a copy of what you sent us:</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};border-radius:14px;padding:6px 18px;">
      <tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Reference", esc(lead.id.toUpperCase()))}
        ${row("Interested in", esc(lead.topic || "General enquiry"))}
        ${row("Phone", esc(lead.phone))}
        ${detailRows(lead)}
      </table></td></tr>
    </table>
    <p style="margin:24px 0 18px;font-size:15px;line-height:1.7;color:#4a3d40;">In a hurry? Message us on WhatsApp and we’ll reply right away.</p>
    <p style="margin:0 0 8px;">${button(`https://wa.me/${site.whatsapp}`, "Chat on WhatsApp")}</p>
    <p style="margin:24px 0 0;font-size:14px;color:${C.muted};">Warm regards,<br><strong style="color:${C.brand};">Team ${esc(site.name)}</strong></p>`;
  return {
    subject: `We received your enquiry — ${site.name}`,
    html: shell({ preheader: "Thank you for contacting us. A consultant will reply shortly.", title: "Enquiry received", body, site }),
    text: `Thank you, ${lead.name} — we've got your enquiry (ref ${lead.id.toUpperCase()}).\n\nTopic: ${lead.topic || "General"}\nPhone: ${lead.phone}\n${textDetails(lead)}\n\nA consultant will reply shortly. Urgent? WhatsApp https://wa.me/${site.whatsapp}\n\n— Team ${site.name}`,
  };
}

export function adminEmail(lead: Lead, site: SiteInfo, total: number) {
  const when = new Date(lead.createdAt).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Karachi" });
  const wa = lead.phone ? `https://wa.me/${lead.phone.replace(/\D/g, "")}` : "";
  const body = `
    <p style="margin:0 0 8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:${C.goldDark};font-weight:700;">New website lead · #${total}</p>
    <h1 style="margin:0 0 20px;font-size:24px;line-height:1.25;color:${C.brand};font-family:Georgia,'Times New Roman',serif;">${esc(lead.name)} — ${esc(lead.topic || "General enquiry")}</h1>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};border-radius:14px;padding:6px 18px;">
      <tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Name", esc(lead.name))}
        ${row("Email", `<a href="mailto:${esc(lead.email)}" style="color:${C.brand};">${esc(lead.email)}</a>`)}
        ${row("Phone", lead.phone ? `<a href="tel:${esc(lead.phone)}" style="color:${C.brand};">${esc(lead.phone)}</a>` : "")}
        ${row("Topic", esc(lead.topic || "General enquiry"))}
        ${row("Received", esc(when))}
        ${row("Reference", esc(lead.id.toUpperCase()))}
        ${detailRows(lead)}
        ${row("Sent from", esc(lead.source || ""))}
      </table></td></tr>
    </table>
    <p style="margin:26px 0 8px;">
      ${button(`mailto:${lead.email}?subject=${encodeURIComponent(`Re: your ${site.name} enquiry`)}`, "Reply by email")}
      ${wa ? `&nbsp; <a href="${esc(wa)}" style="display:inline-block;border:2px solid ${C.brand};color:${C.brand};font-weight:700;font-size:14px;text-decoration:none;padding:11px 24px;border-radius:999px;">WhatsApp</a>` : ""}
    </p>
    <p style="margin:18px 0 0;font-size:13px;"><a href="${siteUrl()}/admin/enquiries" style="color:${C.goldDark};">Open in admin portal →</a></p>`;
  return {
    subject: `New lead: ${lead.name} — ${lead.topic || "General enquiry"}`,
    html: shell({ preheader: `${lead.name} (${lead.email}) sent a new enquiry.`, title: "New website lead", body, site }),
    text: `New website lead #${total}\n\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nTopic: ${lead.topic}\nReceived: ${when}\nRef: ${lead.id.toUpperCase()}\n${lead.source ? `Sent from: ${lead.source}\n` : ""}\n${textDetails(lead)}\n\nAdmin: ${siteUrl()}/admin/enquiries`,
  };
}
