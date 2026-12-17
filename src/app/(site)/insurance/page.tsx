import { ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { getContent, getSiteInfo } from "@/lib/cms/queries";
import { PageHero } from "@/components/sections/page-hero";
import { InsuranceExplorer } from "@/components/sections/insurance-explorer";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { INSURANCE_COVER, INSURANCE_RULES } from "@/lib/visa-data";

export const generateMetadata = () => pageMeta("insurance", "/insurance");

export default async function InsurancePage() {
  const [c, site] = await Promise.all([getContent(), getSiteInfo()]);
  return (
    <>
      <PageHero eyebrow={c["insurance.hero.eyebrow"]} title={c["insurance.hero.title"]} body={c["insurance.hero.body"]} />

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <p className="max-w-2xl text-lg text-muted">{c["insurance.body"]}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSURANCE_COVER.map((x) => (
            <div key={x.title} className="rounded-2xl border border-line bg-white p-6">
              <ShieldCheck className="size-6 text-gold-dark" />
              <h3 className="mt-4 font-display text-xl text-brand">{x.title}</h3>
              <p className="mt-2 text-sm text-muted">{x.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="requirements" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <InsuranceExplorer rules={INSURANCE_RULES} whatsapp={site.whatsapp} />
        <div className="mt-16 text-center">
          <p className="text-muted">Need a policy for another country or a question first?</p>
          <div className="mt-6"><ShimmerButton href="/contact?topic=insurance">Talk to a consultant</ShimmerButton></div>
        </div>
      </section>
    </>
  );
}
