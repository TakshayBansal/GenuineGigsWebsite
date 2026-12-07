import type { Metadata } from "next";
import { ArrowRight, FileSpreadsheet, Mail, Database, Cpu } from "lucide-react";
import Link from "next/link";
import { CTASection, Walkthrough } from "@/components/Blocks";
import { ProductFrame } from "@/components/ProductFrame";
import { Reveal } from "@/components/Reveal";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "GenuineGigs · Supply chain planning and procurement for manufacturers" },
  description: "Turn changing customer schedules into a dated plan, supplier commitments and buyer actions, with an AI assistant across all of it.",
  alternates: { canonical: "/" },
};

const strip = ["Schedule received", "Plan redone", "Shortages dated", "Suppliers asked", "Buyer acts", "Delivery confirmed"];

const steps = [
  { title: "The schedule arrives.", text: "Mail intake reads the customer's email and attachment, or you upload the file. Each line is checked against what this customer usually picks up, so an inflated line is flagged before it drives orders.", shot: "scheduleChange", shotLabel: "Customer schedules" },
  { title: "The plan is redone.", text: "Monthly Replan works out, part by part, what to pull in, push out or newly order, and dates every shortage.", shot: "replan", shotLabel: "Monthly Replan" },
  { title: "You see who it hits.", text: "Every short part shows the products and customers it puts at risk.", shot: "material", shotLabel: "Material" },
  { title: "Suppliers are asked.", text: "Questions go to suppliers by email, replies are read and sorted, and a weekly check learns what each supplier can really deliver.", shot: "communications", shotLabel: "Communications" },
  { title: "The buyer acts.", text: "Each decision lands in the right buyer's action list, with the supplier who can deliver first and costs least.", shot: "buyerActions", shotLabel: "Buyer actions" },
  { title: "The plan confirms it.", text: "Supplier confirmations and receipts feed the next plan. A case closes only when that plan shows the part is covered.", shot: "horizon", shotLabel: "Supply Horizon" },
] as const;

const questions = ["What problems might the latest customer schedule cause?", "Which suppliers haven't confirmed next week's quantities?", "Why is this part short in March?"];

const sources = [
  { icon: FileSpreadsheet, title: "Excel and CSV files" },
  { icon: Mail, title: "Factory mail" },
  { icon: Database, title: "ERP connections" },
  { icon: Cpu, title: "Machine data" },
];

const controls = [
  "A suggestion is never an order: purchase changes wait for a person.",
  "Your admin decides what each role sees and does, including prices.",
  "Every figure links back to its source record.",
  "Automatic supplier emails start only when an admin turns them on, with a weekly limit and an emergency stop.",
  "Each workspace's data is kept separate from every other.",
];

const start = [
  ["Send your files.", "Schedules, BOMs, stock and open orders, in the Excel you already use."],
  ["See your plan.", "We load them and run your first plan with your team."],
  ["Run a month alongside.", "Work the next schedule in GenuineGigs next to your current process and compare."],
  ["Connect when it earns trust.", "Add factory mail, ERP and supplier email once the results hold."],
];

export default function HomePage() {
  const websiteStructuredData = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "GenuineGigs", publisher: { "@id": `${siteUrl}/#organization` } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }} />

    <section className="hero">
      <div className="shell">
        <div className="hero-copy">
          <p className="kicker">Supply chain planning and procurement for manufacturers</p>
          <h1>Customers change the schedule. Your plan, suppliers and buyers keep up.</h1>
          <p className="lead">GenuineGigs reads the schedules, emails and ERP data your factory already runs on. It shows which parts will run short and when, asks suppliers what they can really deliver, and puts every change in front of the buyer who has to act. Gigi, its AI assistant, answers questions across all of it.</p>
          <div className="hero-actions"><Link className="button" href="/demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Link><a className="button button-quiet" href="#how-it-works">See how it works</a></div>
        </div>
        <div className="hero-shot"><ProductFrame priority shot="controlTower" label="Control Tower" /></div>
      </div>
    </section>

    <div className="proof-strip" aria-label="How a schedule change flows"><div className="proof-track">{[0, 1].flatMap(copy => strip.map(item => <span key={`${copy}-${item}`} aria-hidden={copy === 1 ? true : undefined}>{item}<i /></span>))}</div></div>

    <section className="section tone-dark problem">
      <div className="shell">
        <div className="section-head"><h2>The schedule changes every month. Everything after it is done by hand.</h2><p>A revised schedule arrives as an email attachment. Someone retypes it, someone else checks stock, buyers chase suppliers by phone, and the shortage is found when the line stops waiting for a part.</p></div>
        <div className="compare">
          <div className="compare-side"><p className="kicker">Today</p><div className="flow-line">{["Email attachment", "Retyped into Excel", "Shortage found late", "Calls to suppliers", "Buyer hears last"].map(item => <span key={item}>{item}</span>)}</div></div>
          <div className="compare-side is-better"><p className="kicker">With GenuineGigs</p><div className="flow-line">{["Schedule read", "Plan redone", "Shortage dated", "Suppliers asked", "Buyer acts"].map(item => <span key={item}>{item}</span>)}</div></div>
        </div>
      </div>
    </section>

    <Walkthrough title="Follow one schedule change from the customer's email to the supplier's delivery." steps={[...steps]} />

    <section className="section tone-soft">
      <div className="shell split">
        <Reveal className="split-copy">
          <p className="kicker gigi-kicker"><span className="gigi-dot" aria-hidden="true" />Gigi, the AI assistant</p>
          <h2>Ask about anything in your factory. Get an answer you can check.</h2>
          <p>Gigi reads the same schedules, plans, orders and supplier replies your team sees. It knows the page you are on, shows its working, links every figure to its record, and suggests changes for a person to confirm.</p>
          <ul className="question-chips">{questions.map(question => <li key={question}>{question}</li>)}</ul>
          <Link className="text-arrow" href="/gigi">Meet Gigi <ArrowRight size={15} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal delay={80}><ProductFrame shot="gigiAnswer" label="Gigi · What problems might the latest customer schedule cause?" /></Reveal>
      </div>
    </section>

    <section className="section">
      <div className="shell">
        <div className="section-head"><h2>Start from your Excel files. Connect the rest when you&apos;re ready.</h2><p>Planning files, factory mail, ERP connections and machine data all feed one picture of the factory. Your ERP stays the system of record.</p></div>
        <div className="source-tiles">{sources.map(({ icon: Icon, title }) => <div className="source-tile" key={title}><Icon aria-hidden="true" /><strong>{title}</strong></div>)}</div>
        <p className="after-grid"><Link className="text-arrow" href="/integrations">See data and integrations <ArrowRight size={15} aria-hidden="true" /></Link></p>
      </div>
    </section>

    <section className="section tone-soft">
      <div className="shell">
        <div className="section-head"><h2>Software suggests. People decide.</h2></div>
        <ul className="control-list">{controls.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="after-grid"><Link className="text-arrow" href="/security-governance">Security and governance <ArrowRight size={15} aria-hidden="true" /></Link></p>
      </div>
    </section>

    <section className="section">
      <div className="shell">
        <div className="section-head"><h2>Start with one month of your own data.</h2></div>
        <ol className="start-path">{start.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div>
    </section>

    <CTASection title="Bring one month's schedule." text="We'll show you what it means for your parts, suppliers and buyers." />
  </>;
}
