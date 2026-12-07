"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const platformLinks = [
  ["/platform", "Platform overview", "One picture from customer schedule to supplier delivery"],
  ["/platform/supply-chain", "Supply chain planning", "See which parts run short, and when"],
  ["/platform/demand", "Customer schedules and demand", "Know which schedule lines to trust"],
  ["/platform/suppliers", "Suppliers", "Ask suppliers and know who can deliver"],
  ["/platform/procurement", "Procurement", "Every planning decision lands with a buyer"],
  ["/platform/mail-intake", "Mail intake", "Turn factory mail into data"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  useEffect(() => { setOpen(false); setPlatformOpen(false); }, [pathname]);
  return <header className="site-header-shell"><div className="site-header"><div className="header-inner">
    <Logo />
    <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
      <div className={`nav-dropdown ${platformOpen ? "is-open" : ""}`}>
        <button onClick={() => setPlatformOpen(!platformOpen)} aria-expanded={platformOpen} className={pathname.startsWith("/platform") ? "active" : ""}>Platform <ChevronDown size={14}/></button>
        <div className="mega-nav"><div className="mega-intro"><strong>From customer schedule to supplier delivery.</strong><p>One system for the plan, the suppliers and the buyers, with Gigi across all of it.</p></div><div className="mega-links">{platformLinks.map(([href,label,copy]) => <Link href={href} key={href}><strong>{label}</strong><span>{copy}</span></Link>)}</div></div>
      </div>
      <Link className={pathname === "/gigi" ? "active" : ""} href="/gigi">Gigi AI</Link>
      <Link className={pathname === "/integrations" ? "active" : ""} href="/integrations">Integrations</Link>
      <Link className={pathname === "/security-governance" ? "active" : ""} href="/security-governance">Security & Governance</Link>
      <Link href="/demo" className="button button-small">Book a demo <ArrowUpRight size={15}/></Link>
    </nav>
  </div></div></header>;
}
