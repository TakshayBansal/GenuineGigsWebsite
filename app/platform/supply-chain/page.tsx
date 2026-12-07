import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Supply chain planning and shortage recovery",
  description: "See which parts run short, when, and which products and customers they hit. Choose fixes that land in time at the lowest landed cost.",
  alternates: { canonical: "/platform/supply-chain" },
};

export default function SupplyChainPage() {
  return <>
    <PageHero kicker="Supply chain planning" title="Know which parts will run short, when, and what it will hit." text="GenuineGigs plans every part against the customer schedules, stock, BOMs and open orders, dates each shortage, and shows the products and customers it puts at risk. Then it lays out the fixes that can still land in time, cheapest first." shot="horizon" shotLabel="Supply Horizon" />
    <Walkthrough steps={[
      { title: "Start with what needs action.", text: "Control Tower ranks shortages by how soon and how deep they are. Hover a count to see exactly which products and customers are affected.", shot: "controlTower", shotLabel: "Control Tower" },
      { title: "Read one part's whole story.", text: "Each material shows demand, usable stock, open orders, receipts and the customers it serves, on one page.", shot: "material", shotLabel: "Material" },
      { title: "See what you can build.", text: "Product Readiness shows which finished products can be made in full and which part holds each one back.", shot: "readiness", shotLabel: "Product Readiness" },
      { title: "Choose a fix that lands in time.", text: "Recovery compares pulling in an open order, expediting, buying from another approved supplier, moving stock between plants, or a mix. Options that can be delivered come first; among those, the lowest landed cost wins.", shot: "recovery", shotLabel: "Recovery" },
    ]} />
    <CardGrid tone="soft" title="Also in planning" columns={4} cards={[
      { title: "Scenario Lab", text: "Test a demand or supply change without touching the live plan." },
      { title: "Exceptions and Action Center", text: "One queue of what needs a decision, and who owns it." },
      { title: "BOM checks, alternate parts and end-of-life notices", text: "Catch part problems before they reach a purchase order." },
      { title: "Lead-time drift", text: "See when a supplier's real lead time moves away from the agreed one." },
    ]} />
    <Statement>A shortage stays open until the next plan shows the part covered, not when someone ticks a box.</Statement>
    <CTASection />
  </>;
}
