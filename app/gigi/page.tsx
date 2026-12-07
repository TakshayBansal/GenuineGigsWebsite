import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Gigi, the AI assistant for manufacturing",
  description: "Ask about schedules, shortages, orders and suppliers. Answers link every figure to its record; changes wait for a person.",
  alternates: { canonical: "/gigi" },
};

export default function GigiPage() {
  return <>
    <PageHero kicker="Gigi, the AI assistant" title="Ask Gigi anything about your factory." text="Gigi reads across schedules, plans, stock, orders, suppliers and factory mail to answer the question you actually have. It follows up where the answer leads, shows where every figure came from, and suggests what to do next." shot="gigiAnswer" shotLabel="Gigi · What problems might the latest customer schedule cause?" />
    <CardGrid title="What Gigi does" columns={3} cards={[
      { title: "Knows where you are.", text: "Ask about 'this part' or 'this order' and Gigi uses the page you're on." },
      { title: "Reads the whole product.", text: "Planning, procurement, suppliers, customer schedules and mail intake, in one answer." },
      { title: "Shows its working.", text: "Every figure links to its record, and figures are checked against the data before you see them." },
      { title: "Answers as it thinks.", text: "Answers appear word by word, with the steps Gigi is taking." },
      { title: "Suggests, never acts alone.", text: "Gigi can prepare an order change or a supplier email; a person confirms it first." },
      { title: "Respects each role.", text: "Gigi sees only what the person asking may see. Where a role hides prices, so does Gigi." },
    ]} />
    <Walkthrough id="daily-brief" title="Every morning" steps={[
      { title: "A short brief to start the day.", text: "Each person starts the day with a short brief: what changed overnight, what needs them, and the buyer actions waiting.", shot: "gigiBrief", shotLabel: "Gigi · Brief" },
    ]} />
    <Statement>Gigi is part of every screen, not a separate chat window.</Statement>
    <CTASection />
  </>;
}
