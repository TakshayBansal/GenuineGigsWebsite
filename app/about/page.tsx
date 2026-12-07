import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Statement } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "About GenuineGigs",
  description: "Software built for factories that run on changing schedules and full inboxes.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <>
    <PageHero kicker="About GenuineGigs" title="Factories run on changing schedules and full inboxes. We're building the software that keeps up." text="Most planning software assumes clean data arrives on time. In a real factory, schedules change every month, arrive by email, and are retyped by hand, while buyers chase suppliers by phone. GenuineGigs starts where that work actually happens." />
    <CardGrid title="What we believe" columns={3} cards={[
      { title: "Start from the real input.", text: "Email, Excel and the ERP as they are, not as a project would like them to be." },
      { title: "Show the evidence.", text: "Every number links to where it came from. An unknown stays visibly unknown." },
      { title: "People decide.", text: "Software prepares the decision. The person who owns it makes it." },
    ]} />
    <Statement>We build with the planners and buyers who use it, one month&apos;s schedule at a time.</Statement>
    <CTASection />
  </>;
}
