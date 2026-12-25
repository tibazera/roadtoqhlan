import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/Reveal";
import { SplitExplainer } from "@/components/sections/Finance";

export const metadata: Metadata = { title: "Getting us to Sweden" };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="Where your money goes" title="Getting us to Sweden" lead="One goal, flights first." />
      <div className="mx-auto max-w-6xl px-4 pb-20"><SplitExplainer /><Link href="/transparency" className="mt-6 inline-block text-ember underline">Campaign funds and policy →</Link></div>
    </>
  );
}
