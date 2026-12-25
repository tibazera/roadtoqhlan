import { FUNDRAISING_GOAL_EUR, PLAYERS, type CostStatus } from "@/lib/campaign";
import { FUNDS, LEDGER, expensesPaidEur, netDonationsEur } from "@/content/ledger";
import { fundingProgress } from "@/lib/flight";
import { CountUp } from "@/components/site/Motion";

const eur = (n: number) => "€ " + n.toLocaleString("en-US", { maximumFractionDigits: 0 });

const STATUS: Record<CostStatus, { label: string; cls: string; hint: string }> = {
  estimated: { label: "Estimated", cls: "text-dim border-line", hint: "A projected expense" },
  quoted: { label: "Quoted", cls: "text-yellow border-yellow/50", hint: "Backed by a dated supplier quote" },
  booked: { label: "Booked", cls: "text-ember border-ember/60", hint: "A confirmed reservation" },
  paid: { label: "Paid", cls: "text-green border-green/60", hint: "Backed by a payment record" },
  cancelled: { label: "Cancelled/Refunded", cls: "text-blood border-blood/60", hint: "A reversed transaction" },
};

export function StatusBadge({ s }: { s: CostStatus }) {
  const x = STATUS[s];
  return <span title={x.hint} className={`inline-block border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${x.cls}`}>{x.label}</span>;
}

export function SplitExplainer() {
  return (
    <div className="hud p-5">
      <p className="eyebrow">Community goal</p>
      <p className="display mt-2 text-5xl font-extrabold">{eur(FUNDRAISING_GOAL_EUR)}</p>
      <p className="mt-2 text-dim">{eur(FUNDRAISING_GOAL_EUR / PLAYERS)} for each of the four players. Voluntary, never expected.</p>
      <p className="mt-3 text-dim">Flights come first, because round trips from Brazil to Sweden are very expensive. If there is money left after the flights, it goes to an Airbnb, hardware rental and other trip costs. As contributions come in, we will update the amount raised here on the site and show how the money is being divided.</p>
    </div>
  );
}

export function Dashboard() {
  const net = netDonationsEur();
  const pct = Math.floor(fundingProgress(net, FUNDRAISING_GOAL_EUR) * 100);
  const paid = expensesPaidEur();
  const cards: [string, number | null, string, string][] = [
    ["Raised", net, "€ ", ""],
    ["Goal", FUNDRAISING_GOAL_EUR, "€ ", ""],
    ["Funded", pct, "", "%"],
    ["Spent", paid, "€ ", ""],
  ];
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(([k, n, pre, suf]) => (
          <div key={k} className="hud p-4">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-dim">{k}</dt>
            <dd className="display mt-1 text-3xl font-extrabold tabular-nums">{n === null ? "—" : <CountUp to={n} prefix={pre} suffix={suf} />}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-dim">Last financial update: {FUNDS.lastUpdate ?? "no contributions recorded yet"}. Raised is net of bank and conversion fees. Figures come only from the bank account statement.</p>
    </div>
  );
}

export function Ledger() {
  return (
    <div className="hud overflow-x-auto p-1">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="font-mono text-[11px] uppercase tracking-wider text-dim">
          <tr>{["Date", "Category", "Description", "Orig.", "Rate", "EUR", "Fees", "Status", "Receipt", "Updated"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {LEDGER.length === 0 && <tr><td colSpan={10} className="p-6 text-center text-dim">No transactions yet. Every expense will appear here with its receipt (private details removed).</td></tr>}
          {LEDGER.map((e, i) => (
            <tr key={i} className="border-t border-line">
              <td className="p-3">{e.date}</td><td className="p-3">{e.category}</td><td className="p-3">{e.description}</td>
              <td className="p-3 tabular-nums">{e.currency} {e.amount}</td><td className="p-3">{e.rate ?? "—"}</td>
              <td className="p-3 tabular-nums">{e.convertedEur}</td><td className="p-3 tabular-nums">{e.feeEur}</td>
              <td className="p-3"><StatusBadge s={e.status} /></td>
              <td className="p-3">{e.receiptUrl ? <a className="text-ember underline" href={e.receiptUrl} rel="noopener noreferrer">view</a> : "—"}</td>
              <td className="p-3">{e.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PolicyDraft() {
  const items: [string, string][] = [
    ["How funds are held", "Contributions go by direct bank transfer to an international account held by one of the organizers. We chose this to avoid platform fees. It also means no payment platform or independent host holds the money, so we publish what comes in and what goes out."],
    ["Release by milestones", "No money is spent before the goal is reached. Once it is, funds are paid out only against real expenses with receipts, and every payment appears in the public ledger."],
    ["If the goal is not reached", "At the decision checkpoint (about six months before QHLAN) we plan to offer to return contributions by bank transfer instead of spending them."],
    ["Limits on refunds", "Returns are made manually by bank transfer. Bank and currency conversion fees may not be recoverable, and we may need to contact you to confirm where to send the money."],
    ["Still to be decided", "What happens if the event is cancelled, if a player cannot travel, or if money is still left after the trip costs. We will publish the decision here."],
  ];
  return (
    <div id="policy" className="hud p-5">
      <p className="eyebrow">Draft — pending organizer approval, not final</p>
      <dl className="mt-3 grid gap-4">
        {items.map(([k, v]) => (<div key={k}><dt className="font-semibold">{k}</dt><dd className="text-dim">{v}</dd></div>))}
      </dl>
    </div>
  );
}
