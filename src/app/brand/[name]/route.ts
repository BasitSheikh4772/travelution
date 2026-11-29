import { getSiteInfo } from "@/lib/cms/queries";

/**
 * Stable logo URLs used everywhere on the site, in the admin portal and in emails:
 *   /brand/logo · /brand/logo-light · /brand/mark · /brand/mark-light
 * Redirects to the logo uploaded in Admin → Site settings, or to the bundled default.
 * (The uploaded files have unique names, so only this tiny redirect is re-checked.)
 */
const DEFAULTS: Record<string, string> = {
  logo: "/logo.png",
  "logo-light": "/logo-light.png",
  mark: "/mark.png",
  "mark-light": "/mark-light.png",
};

export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  if (!(name in DEFAULTS)) return new Response("Not found", { status: 404 });
  const s = await getSiteInfo();
  // the emblem ("mark") is a decoration: when a custom logo exists, reuse it instead of the old emblem
  const custom = name === "logo" ? s.logo : name === "logo-light" ? s.logoLight : name === "mark" ? s.logo : s.logoLight;
  return new Response(null, {
    status: 302,
    headers: { Location: custom || DEFAULTS[name], "Cache-Control": "no-cache" },
  });
}
