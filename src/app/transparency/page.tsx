import type { Metadata } from "next";
import { PageHead } from "@/components/site/Reveal";
import { BudgetHistory, Dashboard, Ledger, PolicyDraft } from "@/components/sections/Finance";
import { BUDGET_HISTORY, LEDGER } from "@/content/ledger";

export const metadata: Metadata = { title: "Campaign funds" };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="Financial transparency" title="Campaign funds" lead="What came in and what was spent, updated as the campaign moves forward." />
      <div className="mx-auto max-w-6xl px-4 pb-20"><div className="grid gap-8"><Dashboard />
        {LEDGER.length > 0 ? <><h2 className="display text-4xl font-extrabold">Expenses</h2><Ledger /></> : <p className="text-dim">Nothing has been spent yet. Every expense will be listed here with its receipt.</p>}
        {BUDGET_HISTORY.length > 0 && <><h2 className="display text-4xl font-extrabold">Budget history</h2><BudgetHistory /></>}
        <h2 className="display text-4xl font-extrabold">Campaign policy</h2><PolicyDraft /></div></div>
    </>
  );
}
