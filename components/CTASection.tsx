import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection({ title = "Bring one month's schedule.", copy = "Send a recent customer schedule with your stock, BOMs and open orders. We'll show you what it means for your parts, suppliers and buyers." }: { title?: string; copy?: string }) {
  return <section className="cta-section"><div className="shell cta-grid"><div><h2>{title}</h2><p>{copy}</p></div><div className="cta-actions"><Link className="button button-light" href="/demo">Book a demo <ArrowRight size={17}/></Link><Link className="text-arrow" href="/platform">See the platform <ArrowRight size={15}/></Link></div></div></section>;
}
