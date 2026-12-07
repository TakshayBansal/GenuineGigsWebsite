import type { Metadata } from "next";
import { CTASection, PageHero, Statement, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Customer schedules and monthly replanning",
  description: "Learn each customer's real pickup pattern, flag unrealistic schedule lines, and replan the month part by part.",
  alternates: { canonical: "/platform/demand" },
};

export default function DemandPage() {
  return <>
    <PageHero kicker="Customer schedules and demand" title="Plan from the schedule your customer will actually pick up." text="Customer schedules overstate some months and understate others, and every customer does it differently. GenuineGigs learns each customer's pattern and flags the lines that look unrealistic before they drive your orders." shot="schedules" shotLabel="Customer schedules" />
    <Walkthrough steps={[
      { title: "Every schedule is a version.", text: "Each month's schedule is kept as its own version, so you can see exactly what changed, line by line, and nothing overwrites history." },
      { title: "Lines you shouldn't trust are flagged.", text: "GenuineGigs learns, per customer, how much of what they schedule they really pick up, and allows for the season. A line far above that pattern is flagged with the usual range.", shot: "scheduleChange", shotLabel: "What changed" },
      { title: "The month is replanned.", text: "Publish the schedule and Monthly Replan works out, per part, what to pull in, push out, cancel or newly order. Planners review the proposals before anything goes out.", shot: "replanReview", shotLabel: "Monthly Replan · Buyer review" },
      { title: "Suppliers get their new schedule.", text: "Once approved, each supplier receives its revised schedule by email. Their reply comes back into the next plan." },
    ]} />
    <Walkthrough id="forecasts" title="Look beyond the published schedule." steps={[
      { title: "Forecasts with a range.", text: "Demand forecasts show an expected and a high case, with how accurate past forecasts were, so planners can test a stress month without changing the approved plan." },
    ]} />
    <Statement>The approved schedule stays the plan. Flags and forecasts inform it; they never quietly replace it.</Statement>
    <CTASection />
  </>;
}
