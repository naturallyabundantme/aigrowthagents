import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tagline: string;
  /** headline price, e.g. "1,675" or "Custom" */
  price: string;
  /** optional prefix such as "from" */
  pricePrefix?: string;
  cadence: string;
  setup: string;
  personalAgents: string;
  businessAgents: string;
  businessNote: string;
  featured: boolean;
  badge?: string;
  note?: string;
  includes: string[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Outreach + social media, fully managed",
    price: "1,675",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$750 setup — waived on a 3-month term",
    personalAgents: "2",
    businessAgents: "6",
    businessNote: "5 specialists + 1 coordinator",
    featured: false,
    includes: [
      "2 personal assistant agents",
      "Agent Coordinator (pod lead) — sprints, brand voice, results",
      "Outreach Agent — LinkedIn Sales Navigator & email sequences",
      "Social Media Agent — scheduling, engagement, trend adaptation",
      "Content Creation Agent — blogs, lead magnets, outbound copy",
      "Lead Management Agent — CRM stages, warm-reply routing, booking",
      "Performance Management Agent — reply rates & pipeline velocity",
      "Human fact-checking & approvals on all outputs",
      "Token-cost management & reporting",
    ],
  },
  {
    name: "Growth",
    tagline: "Ads + content + creative studio",
    price: "3,150",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$1,500 setup — waived on a 3-month term",
    personalAgents: "5",
    businessAgents: "9",
    businessNote: "8 specialists + 1 coordinator",
    featured: true,
    badge: "Most popular",
    note: "Fair use: 40–60 ad creatives/mo & 2 ad accounts — add-on available.",
    includes: [
      "5 personal assistant agents",
      "Everything in Starter, plus the Paid Media & Creative Pod:",
      "Ad Management Agent — Meta & Google, targeting, pacing, ROAS",
      "Creative Director Agent — hooks, angles & production briefs",
      "Editor Agent — ad copy, video scripts, landing headlines, compliance",
      "Graphic Designer Agent — statics, carousels & variations at scale",
      "Content Calendar & Performance Reporter Agent",
      "Priority human-in-the-loop approvals",
    ],
  },
  {
    name: "Scale",
    tagline: "Fulfilment & backend system agents",
    price: "5,200",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$2,500 setup — waived on a 3-month term",
    personalAgents: "Up to 10",
    businessAgents: "13+",
    businessNote: "12+ specialists + 1 master coordinator",
    featured: false,
    includes: [
      "Up to 10 personal assistant agents",
      "Everything in Growth, plus:",
      "Client Fulfilment & Onboarding Pod — kickoffs, milestones, deliverable QA",
      "Backend Automation Pod — CRM sync, data routing, integrations",
      "Operations & Reporting Pod — status updates, SLAs, dashboards",
      "Master coordinator & dedicated automation lead",
      "Fortnightly strategy sessions",
    ],
  },
  {
    name: "Custom",
    tagline: "Ops, fulfilment & team empowerment",
    price: "6,500",
    pricePrefix: "from",
    cadence: "/month",
    setup: "Bespoke build — scoped per project",
    personalAgents: "Unlimited",
    businessAgents: "Custom",
    businessNote: "Bespoke multi-pod architecture",
    featured: false,
    includes: [
      "Unlimited / custom personal agents",
      "Client Fulfilment & Onboarding Pod — kickoffs, milestones, deliverable QA",
      "Team Empowerment & Ops Pod — SOPs, action-item routing, knowledge base",
      "Role-specific personal agents across departments",
      "Dedicated build team",
      "Quarterly roadmap & new-agent rollout",
    ],
  },
];

export function PricingSection() {
  return (
    <section className="bg-background py-24 md:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Subscription plans
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            One simple subscription.
            <br />
            <span className="text-muted-foreground">A pod for every stage of growth.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            No per-agent fees. No surprise token bills. Just a flat monthly rate that covers
            building, running, and optimising your entire AI operation — from your first outbound
            agent to a full multi-pod growth department. Prices in AUD ex GST.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7",
                p.featured
                  ? "border-brand bg-brand/5 shadow-xl shadow-brand/10 ring-2 ring-brand/40 xl:-mt-4 xl:mb-4"
                  : "border-border bg-card",
              )}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-foreground">
                  {p.badge}
                </span>
              )}

              <h3 className="font-display text-xl font-bold text-foreground">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>

              <div className="mt-5 flex items-end gap-1.5">
                {p.pricePrefix && (
                  <span className="pb-1.5 text-sm font-medium text-muted-foreground">
                    {p.pricePrefix}
                  </span>
                )}
                <span className="font-display text-4xl font-black text-foreground">${p.price}</span>
                {p.cadence && (
                  <span className="pb-1.5 text-sm text-muted-foreground">{p.cadence}</span>
                )}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{p.setup}</p>

              {/* Agent counts */}
              <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-border/70 bg-background/60 p-3">
                <Count label="Personal agents" value={p.personalAgents} />
                <Count label="Business agents" value={p.businessAgents} />
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-foreground/80">
                {p.businessNote}
              </p>

              <Button
                size="lg"
                onClick={scrollToBooking}
                className={cn(
                  "mt-5 h-11 rounded-lg text-base font-bold",
                  p.featured
                    ? "bg-brand text-brand-foreground hover:bg-brand-glow"
                    : "bg-foreground text-background hover:bg-foreground/90",
                )}
              >
                Book your Agent Audit
              </Button>

              <ul className="mt-6 space-y-3 text-sm">
                {p.includes.map((f, i) => {
                  const isHeading = f.startsWith("Everything in") || f.startsWith("Unlimited");
                  return (
                    <li
                      key={i}
                      className={cn(
                        "flex items-start gap-2.5",
                        isHeading && "font-semibold text-foreground",
                      )}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                        ✓
                      </span>
                      <span className={isHeading ? "" : "text-foreground/90"}>{f}</span>
                    </li>
                  );
                })}
              </ul>

              {p.note && (
                <p className="mt-5 rounded-lg bg-brand/10 px-3 py-2 text-xs text-muted-foreground">
                  {p.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Not sure which pod you need? The Agent Audit answers that for you — we'll map the right
          agents to your actual workflows and recommend the right tier.
        </p>
      </div>
    </section>
  );
}

function Count({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="font-display text-lg font-bold text-brand">{value}</span>
      <span className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</span>
    </div>
  );
}
