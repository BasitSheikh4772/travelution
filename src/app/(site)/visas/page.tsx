import { pageMeta } from "@/lib/seo";
import { getContent, getSiteInfo, getVisaGuides } from "@/lib/cms/queries";
import { PageHero } from "@/components/sections/page-hero";
import { VisaExplorer } from "@/components/sections/visa-explorer";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { GUIDE_COUNTRIES, VISA_COUNTRIES } from "@/lib/visa-data";

export const generateMetadata = () => pageMeta("visas", "/visas");

export default async function VisasPage() {
  const [c, site, guides] = await Promise.all([getContent(), getSiteInfo(), getVisaGuides()]);
  return (
    <>
      <PageHero eyebrow={c["visas.hero.eyebrow"]} title={c["visas.hero.title"]} body={c["visas.hero.body"]} />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <VisaExplorer countries={[...VISA_COUNTRIES, ...GUIDE_COUNTRIES]} guides={guides} whatsapp={site.whatsapp} />
        <div className="mt-16 text-center">
          <p className="text-muted">Don’t see your country? We assist with visas for many more destinations.</p>
          <div className="mt-6"><ShimmerButton href="/contact?topic=visa">Ask about a visa</ShimmerButton></div>
        </div>
      </section>
    </>
  );
}
