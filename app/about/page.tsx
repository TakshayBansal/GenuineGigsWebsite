import type { Metadata } from "next";
import { ArrowRight, Eye, FileSpreadsheet, UserCheck } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = { title: "About", description: "Why GenuineGigs is building supply chain planning and procurement software for factories that run on changing schedules and full inboxes.", alternates: { canonical: "/about" } };
const beliefs = [
  [FileSpreadsheet, "Start from the real input", "Email, Excel and the ERP as they are, not as a project would like them to be."],
  [Eye, "Show the evidence", "Every number links to where it came from. An unknown stays visibly unknown."],
  [UserCheck, "People decide", "Software prepares the decision. The person who owns it makes it."],
] as const;
export default function AboutPage() { return <>
  <section className="page-hero"><div className="shell page-hero-inner"><p className="kicker">About GenuineGigs</p><h1>Factories run on changing schedules and full inboxes. We&apos;re building the software that keeps up.</h1><p>Most planning software assumes clean data arrives on time. In a real factory, schedules change every month, arrive by email, and are retyped by hand, while buyers chase suppliers by phone. GenuineGigs starts where that work actually happens.</p><div className="hero-actions" style={{justifyContent:"center"}}><Link className="button button-light" href="/demo">Book a demo <ArrowRight size={17}/></Link><Link className="secondary-link" href="/platform">See the platform</Link></div></div></section>
  <section className="section"><div className="shell"><div className="chapter-head"><h2>What we believe.</h2><p>The hard part starts when the schedule changes: someone has to read it, work out what each part now needs, ask suppliers what they can really deliver, and make sure the buyer who has to act knows in time.</p></div><div className="feature-grid">{beliefs.map(([Icon,title,copy])=><article className="feature-card" key={title}><Icon/><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
  <section className="section dark-section"><div className="shell split"><div><p className="kicker">How we work</p><h2>Built with the planners and buyers who use it.</h2><p>We build one month&apos;s schedule at a time, alongside the people who own the decisions.</p></div><div className="timeline">{["Read the schedule as it arrives","Plan every part against it","Ask suppliers what they can deliver","Put each change in front of the right buyer"].map((step,i)=><div className="timeline-row" key={step}><span>{String(i+1).padStart(2,"0")}</span><strong>{step}</strong><p>One picture of the factory, kept up to date.</p></div>)}</div></div></section>
  <CTASection/>
</>; }
