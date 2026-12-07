import type { Metadata } from "next";
import { CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Supplier capacity and communication",
  description: "Weekly capacity checks, supplier replies read for you, and a delivery record that guides who to order from.",
  alternates: { canonical: "/platform/suppliers" },
};

export default function SuppliersPage() {
  return <>
    <PageHero kicker="Suppliers" title="Know which suppliers can deliver before you count on them." text="GenuineGigs asks suppliers what they can supply, reads their replies, and builds a record of who delivers what they promise. When a part runs short, it suggests the suppliers who can actually help." shot="suppliers" shotLabel="Suppliers" />
    <Walkthrough steps={[
      { title: "A weekly check, without the phone calls.", text: "Each week, suppliers get a short email asking whether they can supply the quantities you'll need. Their answer (yes, part of it, no, or silence) is recorded and followed up." },
      { title: "Questions and replies in one place.", text: "Ask a supplier about a delay or a change and the reply is read, sorted and attached to the part it concerns.", shot: "communications", shotLabel: "Communications" },
      { title: "A record built from what happened.", text: "Each supplier's on-time history, lead times, price and answers to the weekly check build a score that planning and buyers both use." },
      { title: "Suppliers answer from a link.", text: "Suppliers accept orders and changes, send quotations and upload invoices through a secure link, with no software to install." },
    ]} />
    <section className="section tone-soft"><div className="shell narrow"><p className="kicker">Control</p><p className="big-line">Automatic supplier emails start only after an admin approves them, with a weekly limit, an opt-out for any supplier and an emergency stop.</p></div></section>
    <Statement>When a shortage appears, the suppliers suggested first are the ones who have shown they can deliver.</Statement>
    <CTASection />
  </>;
}
