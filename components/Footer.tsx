import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";

const columns = [
  ["Platform", ["Overview", "/platform"], ["Supply chain planning", "/platform/supply-chain"], ["Customer schedules and demand", "/platform/demand"], ["Suppliers", "/platform/suppliers"]],
  ["Execution", ["Procurement", "/platform/procurement"], ["Mail intake", "/platform/mail-intake"], ["Gigi AI", "/gigi"]],
  ["Trust", ["Integrations", "/integrations"], ["Security & Governance", "/security-governance"], ["About", "/about"]],
] as const;

export function Footer() { return <footer className="site-footer">
  <div className="shell footer-cta"><div><p className="kicker">Start with your own data</p><h2>See the shortage before the line does.</h2><p>Map one month&apos;s schedule, your suppliers and your buyers with our team.</p></div><Link className="button button-light" href="/demo">Book a demo <ArrowUpRight size={17}/></Link></div>
  <div className="shell footer-grid"><div className="footer-brand"><Logo light/><p>Supply chain planning and procurement for manufacturers.</p></div>{columns.map(([title,...links]) => <div className="footer-column" key={title}><strong>{title}</strong>{links.map(([label,href]) => <Link href={href} key={href}>{label}</Link>)}</div>)}</div>
  <div className="shell footer-bottom"><span>© {new Date().getFullYear()} GenuineGigs</span><span>Plan, source and deliver from one picture of the factory.</span></div>
</footer>; }
