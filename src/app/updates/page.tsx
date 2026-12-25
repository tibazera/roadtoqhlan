import type { Metadata } from "next";
import { PageHead } from "@/components/site/Reveal";
import { FUNDRAISING_GOAL_EUR } from "@/lib/campaign";


export const metadata: Metadata = { title: "Campaign news" };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="Updates" title="Campaign news" lead="Campaign updates, financial reports, player preparation and travel news." />
      <div className="mx-auto max-w-6xl px-4 pb-20"><article className="hud max-w-3xl p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ember"><time dateTime="2026-12-25">December 25, 2026</time></p>
        <h2 className="display mt-1 text-4xl font-extrabold">The road to QHLAN starts today</h2>
        <div className="mt-4 grid gap-4 text-dim">
          <p>Merry Christmas, QuakeWorld! Today we are launching our campaign to bring four Brazilian players to QHLAN 2028 in Sweden. GT, Mur and Tiba are planned participants, and the fourth player has not been decided yet.</p>
          <p>Our community goal is €{FUNDRAISING_GOAL_EUR.toLocaleString("en-US")}. We know this is a lot of money. But we have almost a year and a half to raise it, and if every player chips in with whatever small amount they can, we believe we can get there.</p>
          <p>Thank you to everyone, even if all you do is share the project.</p>
        </div>
      </article></div>
    </>
  );
}
