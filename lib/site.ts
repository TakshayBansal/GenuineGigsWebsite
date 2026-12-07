export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://genuinegigs.com";

/** The five product pages, in menu order. One place for the header drop-down, the footer and the overview cards. */
export const productPages = [
  { href: "/platform/supply-chain", label: "Supply chain planning", hint: "See which parts run short, and when", card: "See which parts run short, when, and who it affects." },
  { href: "/platform/demand", label: "Customer schedules and demand", hint: "Know which schedule lines to trust", card: "Check each customer's schedule against what they really pick up." },
  { href: "/platform/suppliers", label: "Suppliers", hint: "Ask suppliers and know who can deliver", card: "Ask suppliers, read their replies, learn what they can deliver." },
  { href: "/platform/procurement", label: "Procurement", hint: "Every planning decision lands with a buyer", card: "Every planning decision becomes a buyer's action, from RFQ to invoice." },
  { href: "/platform/mail-intake", label: "Mail intake", hint: "Turn factory mail into data", card: "Turn the factory's email and attachments into data." },
] as const;

/** Every page the sitemap lists. */
export const sitePages = ["", "/platform", ...productPages.map(page => page.href), "/gigi", "/integrations", "/security-governance", "/about", "/demo"];

/** Product screenshots, captured from the synthetic test workspace (invented data). Width and height are the files' own. */
export const shots = {
  controlTower: { src: "/screens/control-tower.png", alt: "Control Tower showing how many parts run short, how soon, and which customers depend on them" },
  horizon: { src: "/screens/horizon.png", alt: "Supply Horizon showing each part's stock, deliveries and shortage windows across the plan" },
  material: { src: "/screens/material.png", alt: "A material page showing stock level, deliveries and planned demand over time" },
  readiness: { src: "/screens/readiness.png", alt: "Product Readiness showing which finished products can be built and the customers they are built for" },
  recovery: { src: "/screens/recovery.png", alt: "A recovery case comparing a supply plan for a short part, with cost at stake and suppliers asked" },
  schedules: { src: "/screens/schedules.png", alt: "Customer schedules, with every month kept as its own version and the change against the previous one" },
  scheduleChange: { src: "/screens/schedule-change.png", alt: "What changed in a new customer schedule, with an unusual increase flagged" },
  replan: { src: "/screens/replan.png", alt: "Monthly Replan listing pull-ins, push-outs and new orders per part" },
  replanReview: { src: "/screens/replan-review.png", alt: "Buyer review of the monthly replan, where proposals are approved before anything reaches a supplier" },
  communications: { src: "/screens/communications.png", alt: "Supplier communications with availability requests, replies and the parts they concern" },
  suppliers: { src: "/screens/suppliers.png", alt: "Supplier records with open supply, delivery scores and qualification" },
  buyerActions: { src: "/screens/buyer-actions.png", alt: "Buyer actions listing orders to place, change or chase, by where they came from" },
  approvals: { src: "/screens/approvals.png", alt: "Approvals waiting for the right person to sign off" },
  intake: { src: "/screens/intake.png", alt: "Mail Intake listing customer schedules found in factory email, waiting for review" },
  reconciliation: { src: "/screens/reconciliation.png", alt: "ERP vs machine data comparing shop-floor consumption with ERP records and the BOM, with value at stake" },
  integrations: { src: "/screens/integrations.png", alt: "Integrations with source connections and planning file uploads" },
  roles: { src: "/screens/roles.png", alt: "People and access, where the admin sets what each role can see and do" },
  gigiAnswer: { src: "/screens/gigi-answer.png", alt: "Gigi answering what problems the latest customer schedule might cause, with the changed line, why it may be overstated, and its sources" },
  gigiBrief: { src: "/screens/gigi-brief.png", alt: "Gigi open beside Control Tower with the day's brief: what needs this person and why" },
  home: { src: "/screens/home.png", alt: "Home page listing each person's decisions, supplier messages and open cases" },
  scenarios: { src: "/screens/scenarios.png", alt: "Scenario Lab testing a change without touching the live plan" },
  customers: { src: "/screens/customers.png", alt: "Customers page showing each customer's models and the parts that need action" },
} as const;

export type ShotKey = keyof typeof shots;
