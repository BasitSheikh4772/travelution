import { connection } from "next/server";
import { readDb } from "@/lib/cms/db";
import { PageTitle } from "@/components/admin/shell";
import { LeadsTable } from "@/components/admin/leads-table";

// Per-request admin screen: skip instant-navigation validation (dev overlay insight)
export const instant = false;

export default async function Enquiries() {
  await connection(); // admin screens always render per request
  const { leads } = await readDb(["leads"]);
  return (
    <>
      <PageTitle title="Enquiries" sub="Every lead from the website’s contact, Hajj and trip-design forms — search, filter, open for full details, or export." />
      <LeadsTable initial={leads} />
    </>
  );
}
