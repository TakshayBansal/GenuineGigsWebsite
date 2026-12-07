import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Procurement connected to planning",
  description: "Every planning decision becomes a buyer action, from RFQ and approval to purchase order, receipt and invoice match.",
  alternates: { canonical: "/platform/procurement" },
};

export default function ProcurementPage() {
  return <>
    <PageHero kicker="Procurement" title="Every planning decision lands with the buyer who has to act on it." text="When planning pulls in an order, pushes one out or needs a new one, the part's buyer gets it as a clear action: what to change, with which supplier, by when. From there, sourcing, approval, the purchase order, delivery and the invoice all stay linked to the reason it started." shot="buyerActions" shotLabel="Buyer actions" />
    <Walkthrough steps={[
      { title: "One list of what to do.", text: "Buyer actions gathers every order to place, change or chase, from planning, recovery and the monthly replan, with its value at stake. The part's named buyer gets it; otherwise it goes to the team queue." },
      { title: "Source and compare properly.", text: "Send RFQs, read quotations straight from the supplier's documents, and compare on landed cost, lead time and supplier record, not unit price alone." },
      { title: "Approve by your rules.", text: "Your approval rules decide who signs off which awards and orders. Nothing is sent to a supplier without that approval.", shot: "approvals", shotLabel: "Approvals" },
      { title: "Follow it to the invoice.", text: "Supplier acceptance, gate entry, stores receipt, quality inspection and the invoice match against the order are tracked in one place. Price differences are caught before payment." },
    ]} />
    <CardGrid tone="soft" title="Also in procurement" columns={4} cards={[
      { title: "Spend and price history", text: "See where money goes and how prices move." },
      { title: "Supplier watch", text: "Be warned when a supplier's behaviour changes." },
      { title: "Planned orders", text: "See the orders the plan will need before they are due." },
      { title: "Outbox", text: "Every update bound for your ERP waits for approval, then is recorded once sent." },
    ]} />
    <Statement>When a supplier accepts or delivers, the plan updates. Procurement and planning never work from two versions of the truth.</Statement>
    <CTASection />
  </>;
}
