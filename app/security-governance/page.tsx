import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Security and governance",
  description: "Admin-managed roles, hidden prices, approvals for every order change, separate workspaces and controlled supplier email.",
  alternates: { canonical: "/security-governance" },
};

const questions = [
  ["Who can see what?", "Your admin decides what each role sees and does, and can create new roles. Each person is limited to their plants, and prices are hidden from roles that shouldn't see them."],
  ["Can the AI change an order?", "No. Gigi and the planning engine prepare suggestions; a person with the right authority confirms every order and every order change."],
  ["What reaches suppliers?", "Automatic emails run only once an admin approves them, with a weekly limit, a per-supplier opt-out and an emergency stop. A supplier's reply changes the plan by itself only when the email is verified as coming from that supplier; otherwise a person reviews it."],
  ["What reaches our ERP?", "Nothing by default. Updates back to the ERP are switched on separately, and each one waits for approval."],
  ["Is our data kept apart?", "Each company's data sits in its own workspace, separated by the database itself, not only by the application."],
];

export default function SecurityPage() {
  return <>
    <PageHero kicker="Security and governance" title="Your rules decide who sees what and what gets sent." text="GenuineGigs suggests, people decide. Your admin sets what each role can see and do, every change to an order waits for the right approval, and nothing reaches a supplier or your ERP without your say." shot="roles" shotLabel="Roles and access" />
    <section className="section" id="how-it-works">
      <div className="shell">
        <div className="section-head"><h2>Five questions answered</h2></div>
        <dl className="qa-list">{questions.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
      </div>
    </section>
    <CardGrid tone="soft" title="Also included" columns={5} cards={[
      { title: "Single sign-on", text: "Sign in with your company login (OpenID Connect)." },
      { title: "Audit log", text: "Every approval and change is recorded." },
      { title: "AI spending limits", text: "Limits per question, per person and per workspace." },
      { title: "Documents are data", text: "Text from emails and supplier documents is treated as information, never as instructions to the AI." },
      { title: "Real reporting lines", text: "Each person's manager is set individually, so team views and reports follow your real reporting lines." },
    ]} />
    <Statement>Start read-only. Widen what GenuineGigs may do only when your team trusts the results.</Statement>
    <CTASection />
  </>;
}
