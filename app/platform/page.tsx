import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement } from "@/components/Blocks";
import { Loop } from "@/components/Loop";
import { productPages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product overview",
  description: "One system from customer schedule to supplier delivery: demand, planning, suppliers, procurement and mail intake.",
  alternates: { canonical: "/platform" },
};

const roles = [
  { title: "Planners", text: "Publish the month's schedules and work the replan." },
  { title: "Buyers", text: "Act on a single list of what to order, change or chase." },
  { title: "Purchase managers", text: "Approve awards and changes, and see where money goes." },
  { title: "Plant managers", text: "See what is at risk this month and who is on it." },
  { title: "Admins", text: "Set roles, connect data and choose what runs automatically." },
];

export default function OverviewPage() {
  return <>
    <PageHero kicker="Product overview" title="One picture of the factory, from customer schedule to supplier delivery." text="Schedules, stock, BOMs, open orders, supplier replies and receipts live in one place. When one of them changes, the plan, the suppliers' asks and the buyers' work change with it." shot="home" shotLabel="Home" />
    <section className="section" id="how-it-works">
      <div className="shell split loop-split">
        <div className="split-copy"><h2>Every change goes round the same loop.</h2><p>Mail and files bring in the customer&apos;s schedule. The plan works out what each part needs. Suppliers and buyers act on it, and their confirmations and receipts feed the next plan. Gigi reads every step, so any question has an answer.</p></div>
        <Loop />
      </div>
    </section>
    <CardGrid tone="soft" title="Five parts, one system." cards={productPages.map(page => ({ title: page.label, text: page.card, href: page.href }))} columns={5} />
    <CardGrid title="Who uses it" cards={roles} columns={5} />
    <Statement>Each person opens GenuineGigs to their own work, not a wall of dashboards.</Statement>
    <CTASection />
  </>;
}
