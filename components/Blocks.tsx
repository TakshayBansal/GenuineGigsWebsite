import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ShotKey } from "@/lib/site";
import { ProductFrame } from "./ProductFrame";
import { Reveal } from "./Reveal";

/** Top of an inner page: small line, headline, text, buttons, then the page's main screen. */
export function PageHero({ kicker, title, text, shot, shotLabel }: { kicker: string; title: string; text: string; shot?: ShotKey; shotLabel?: string }) {
  return <>
    <section className="page-hero">
      <div className="shell page-hero-inner">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <div className="hero-actions"><Link className="button" href="/demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Link>{shot && <a className="button button-quiet" href="#how-it-works">See how it works</a>}</div>
      </div>
    </section>
    {shot && <div className="shell page-proof"><ProductFrame priority shot={shot} label={shotLabel ?? kicker} /></div>}
  </>;
}

export type Step = { title: string; text: string; shot?: ShotKey; shotLabel?: string; link?: { href: string; label: string } };

/** Numbered walkthrough: text on one side, the screen on the other, alternating sides. */
export function Walkthrough({ id = "how-it-works", title, intro, steps }: { id?: string; title?: string; intro?: string; steps: Step[] }) {
  return <section className="section" id={id}>
    <div className="shell">
      {title && <div className="section-head"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>}
      <ol className="walkthrough">
        {steps.map((step, index) => <li key={step.title} className={`walk-step ${step.shot ? "" : "no-shot"}`}>
          <Reveal className="walk-copy">
            {steps.length > 1 && <span className="step-number">{String(index + 1).padStart(2, "0")}</span>}
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.link && <Link className="text-arrow" href={step.link.href}>{step.link.label} <ArrowRight size={15} aria-hidden="true" /></Link>}
          </Reveal>
          {step.shot && <Reveal className="walk-shot" delay={80}><ProductFrame shot={step.shot} label={step.shotLabel ?? step.title} /></Reveal>}
        </li>)}
      </ol>
    </div>
  </section>;
}

export type Card = { title: string; text?: string; href?: string };

/** A grid of small cards. Cards with a link become links. */
export function CardGrid({ title, intro, cards, columns = 3, tone }: { title?: string; intro?: string; cards: Card[]; columns?: 2 | 3 | 4 | 5; tone?: "soft" | "dark" }) {
  return <section className={`section ${tone ? `tone-${tone}` : ""}`}>
    <div className="shell">
      {title && <div className="section-head"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>}
      <div className={`card-grid cols-${columns}`}>
        {cards.map(card => {
          const body = <><h3>{card.title}</h3>{card.text && <p>{card.text}</p>}{card.href && <span className="card-arrow"><ArrowRight size={15} aria-hidden="true" /></span>}</>;
          return card.href ? <Link className="card is-link" href={card.href} key={card.title}>{body}</Link> : <article className="card" key={card.title}>{body}</article>;
        })}
      </div>
    </div>
  </section>;
}

/** One short statement between sections. */
export function Statement({ children }: { children: ReactNode }) {
  return <section className="statement"><div className="shell"><p>{children}</p></div></section>;
}

/** Closing call to action, before the footer. */
export function CTASection({ title = "Bring one month's schedule.", text = "We'll show you what it means for your parts, suppliers and buyers." }: { title?: string; text?: string }) {
  return <section className="cta-section"><div className="shell cta-grid"><div><h2>{title}</h2><p>{text}</p></div><Link className="button button-light" href="/demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Link></div></section>;
}
