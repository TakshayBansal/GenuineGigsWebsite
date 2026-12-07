import type { Metadata } from "next";
import { CardGrid, CTASection, PageHero, Walkthrough } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Data and integrations",
  description: "Start from Excel, then add factory mail, read-only ERP connections and machine data. Your ERP stays the system of record.",
  alternates: { canonical: "/integrations" },
};

const path = ["Excel files", "Factory mail", "Read-only ERP", "Approved updates back to ERP"];

export default function IntegrationsPage() {
  return <>
    <PageHero kicker="Data and integrations" title="Start from the files you have. Connect the rest when you're ready." text="Most factories start by uploading the Excel they already keep. Factory mail, ERP connections and machine data can follow, one at a time. Your ERP stays the system of record throughout." shot="integrations" shotLabel="Integrations" />
    <Walkthrough title="Four ways in" steps={[
      { title: "Planning files.", text: "Upload one workbook of parts, BOMs, stock, open orders, schedules and price lists. A preview shows every row's problem in plain words before anything is saved, and uploading the same file twice changes nothing.", shot: "integrations", shotLabel: "Planning files" },
      { title: "Factory mail.", text: "Connect a shared mailbox and the business data in it is read for you.", link: { href: "/platform/mail-intake", label: "Mail intake" } },
      { title: "ERP connections.", text: "Read-only connections bring in orders, receipts and stock on a schedule. Updates back to the ERP are optional, and each one waits for approval." },
      { title: "Machine data.", text: "Upload a shop-floor consumption export, however messy its headings. GenuineGigs compares it with what the ERP recorded and with the BOM, and shows the gaps: a line using more steel than planned, a part fitted three times where the BOM says four, a machine the ERP doesn't know.", shot: "reconciliation", shotLabel: "ERP vs machine data" },
    ]} />
    <CardGrid tone="soft" title="Keeping data clean" columns={3} cards={[
      { title: "Part numbers", text: "Map customer, supplier and old codes to your own, once." },
      { title: "Sources stay visible", text: "Every value shows where it came from and when." },
      { title: "Files are checked first", text: "Formulas in uploaded sheets are never run; files are checked before they are read." },
    ]} />
    <section className="section"><div className="shell"><div className="section-head"><h2>Adoption path</h2></div><ol className="path-line">{path.map(step => <li key={step}>{step}</li>)}</ol></div></section>
    <CTASection />
  </>;
}
