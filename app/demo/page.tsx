import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { DemoForm } from "@/components/DemoForm";

export const metadata: Metadata = { title: "Book a demo", description: "Bring one month's customer schedule with your stock, BOMs and open orders, and see what it means for your parts, suppliers and buyers.", alternates:{canonical:"/demo"} };
export default function DemoPage() { return <section className="section demo-page"><div className="shell demo-layout"><div className="demo-copy"><p className="kicker">Book a demo</p><h1>Bring one month&apos;s schedule.</h1><p>Send us a recent customer schedule with your stock, BOMs and open orders, in the Excel you already use. We&apos;ll show you what it means for your parts, suppliers and buyers.</p><div className="demo-points"><div className="demo-point"><CheckCircle2 size={18}/>Your own data, loaded into a private workspace</div><div className="demo-point"><CheckCircle2 size={18}/>The shortages and supplier asks it creates</div><div className="demo-point"><CheckCircle2 size={18}/>How your team would work the month in GenuineGigs</div></div></div><DemoForm/></div></section>; }
