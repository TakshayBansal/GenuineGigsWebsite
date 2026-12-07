import Link from "next/link";
import { productPages } from "@/lib/site";
import { Logo } from "./Logo";

const columns: [string, [string, string][]][] = [
  ["Product", productPages.map(page => [page.label, page.href])],
  ["Gigi and data", [["Gigi", "/gigi"], ["Data and integrations", "/integrations"], ["Product overview", "/platform"]]],
  ["Company", [["Security and governance", "/security-governance"], ["About", "/about"], ["Book a demo", "/demo"]]],
];

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-brand"><Logo light /><p>Supply chain planning and procurement for manufacturers.</p></div>
      {columns.map(([title, links]) => <div className="footer-column" key={title}><strong>{title}</strong>{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>)}
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} GenuineGigs</span><span>Plan, source and deliver from one picture of the factory.</span></div>
  </footer>;
}
