"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { productPages } from "@/lib/site";
import { Logo } from "./Logo";

const topLinks = [["/gigi", "Gigi"], ["/integrations", "Data and integrations"], ["/security-governance", "Security"]] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  useEffect(() => { setOpen(false); setProductOpen(false); }, [pathname]);
  useEffect(() => {
    if (!productOpen) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !dropdown.current?.contains(event.target as Node)) setProductOpen(false);
    };
    document.addEventListener("mousedown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [productOpen]);
  return <header className="site-header">
    <div className="shell header-inner">
      <Logo />
      <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main">
        <div ref={dropdown} className={`nav-dropdown ${productOpen ? "is-open" : ""}`}>
          <button type="button" onClick={() => setProductOpen(!productOpen)} aria-expanded={productOpen} className={pathname.startsWith("/platform") ? "active" : ""}>Product <ChevronDown size={14} aria-hidden="true" /></button>
          <div className="mega-nav">
            <div className="mega-intro"><strong>One system from a customer&apos;s schedule to the supplier&apos;s delivery.</strong><Link href="/platform">Product overview <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
            <div className="mega-links">{productPages.map(page => <Link href={page.href} key={page.href} aria-current={pathname === page.href ? "page" : undefined}><strong>{page.label}</strong><span>{page.hint}</span></Link>)}</div>
          </div>
        </div>
        {topLinks.map(([href, label]) => <Link key={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined} href={href}>{label}</Link>)}
        <Link href="/demo" className="button button-small">Book a demo <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </nav>
    </div>
  </header>;
}
