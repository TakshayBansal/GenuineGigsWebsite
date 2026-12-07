import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Turn factory email into data",
  description: "Read customer schedules, supplier terms and stock statements from email and attachments, checked by a person before use.",
  alternates: { canonical: "/platform/mail-intake" },
};

export default function MailIntakePage() {
  return <>
    <PageHero kicker="Mail intake" title="Your factory runs on email. GenuineGigs reads it." text="Customer schedules, supplier terms, stock statements and delivery schedules arrive as attachments, forwarded threads and phone photos. GenuineGigs reads them, finds the business data inside, and puts it where it belongs, after a person has checked it." shot="intake" shotLabel="Mail Intake" />
    <Walkthrough steps={[
      { title: "Connect a shared mailbox.", text: "Point GenuineGigs at the shared business mailbox your team already uses (Microsoft 365 today). Personal mailboxes are never read." },
      { title: "It finds what matters.", text: "Each email and attachment is sorted into customer schedules, supplier schedules, supplier terms, stock statements and confirmations; the rest is set aside. Excel, PDF and photos of printed sheets are all read.", shot: "intake", shotLabel: "Mail Intake" },
      { title: "Names are matched to your records.", text: "A customer's part code, a supplier's short name or an old drawing number is matched to your own records. Anything unclear is asked once, then remembered." },
      { title: "A person checks, then it flows in.", text: "Every finding waits for review before it changes any data. An approved schedule arrives in Customer schedules as a draft, ready for the planner to publish." },
    ]} />
    <CardGrid tone="soft" title="Controls" columns={3} cards={[
      { title: "Photo reading is your choice", text: "Reading photos with an AI provider is a setting per workspace: off, our approved provider, or your own account." },
      { title: "Originals are kept", text: "Original emails are kept for two years by default, or as long as you choose." },
      { title: "Works for any factory", text: "Nothing is set up for one customer's format: the same reading works for any factory's mail." },
    ]} />
    <Statement>No more retyping attachments into Excel. The email is the input.</Statement>
    <CTASection />
  </>;
}
