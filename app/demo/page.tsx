import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { DemoForm } from "@/components/DemoForm";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Bring one month's schedule and see what it means for your parts, suppliers and buyers.",
  alternates: { canonical: "/demo" },
};

const points = ["Your own data, loaded into a private workspace", "The shortages and supplier asks it creates", "How your team would work the month in GenuineGigs"];

export default function DemoPage() {
  return <section className="demo-page">
    <div className="shell demo-layout">
      <div className="demo-copy">
        <p className="kicker">Book a demo</p>
        <h1>Bring one month&apos;s schedule.</h1>
        <p className="lead">Send us a recent customer schedule with your stock, BOMs and open orders, in the Excel you already use. We&apos;ll show you what it means for your parts, suppliers and buyers.</p>
        <ul className="demo-points">{points.map(point => <li key={point}><CheckCircle2 size={18} aria-hidden="true" />{point}</li>)}</ul>
      </div>
      <DemoForm />
    </div>
  </section>;
}
