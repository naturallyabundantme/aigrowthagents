import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tagline: string;
  /** headline price, e.g. "1,800" or "Custom" */
  price: string;
  /** optional prefix such as "from" */
  pricePrefix?: string;
  cadence: string;
  setup: string;
  featured: boolean;
  badge?: string;
  note?: string;
  headline: string;
  includes: string[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Outreach + social media, fully managed",
    price: "1,800",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$750 setup — waived on a 3-month term",
    featured: false,
    headline: "A consistent pipeline of warm conversations.",
    includes: [
      "Always-on LinkedIn & email outreach that books meetings",
      "Social media presence that stays active without your time",
      "Fresh content — blogs, lead magnets, outbound copy",
      "Warm replies routed to the right person and booked automatically",
      "Clear reporting on reply rates, pipeline & where leads stall",
      "Human fact-checking & approvals on every output",
      "Token-cost management & reporting built in",
    ],
  },
  {
    name: "Growth",
    tagline: "Ads + content + creative studio",
    price: "3,400",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$1,500 setup — waived on a 3-month term",
    featured: true,
    badge: "Most popular",
    note: "Fair use: 40–60 ad creatives/mo & 2 ad accounts — add-on available.",
    headline: "A full growth engine filling your funnel with qualified leads.",
    includes: [
      "Everything in Starter, plus:",
      "Meta & Google ads managed for you — targeting, pacing, ROAS",
      "Scroll-stopping ad creative planned from your winning hooks",
      "On-brand ad copy, video scripts & landing-page headlines",
      "Static ads, carousels & variations produced at scale",
      "A live content calendar & performance reporting",
      "Priority human-in-the-loop approvals",
    ],
  },
  {
    name: "Scale",
    tagline: "Fulfilment & backend system agents",
    price: "5,400",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$2,500 setup — waived on a 3-month term",
    featured: false,
    headline: "A back office that runs itself, from onboarding to reporting.",
    includes: [
      "Everything in Growth, plus:",
      "Automated client onboarding, milestones & deliverable QA",
      "Backend automation — CRM sync, data routing & integrations",
      "Live ops dashboards, status updates & SLAs",
      "Fortnightly strategy sessions with a dedicated automation lead",
    ],
  },
  {
    name: "Custom",
    tagline: "Personal assistant agents for every team member",
    price: "6,800",
    pricePrefix: "from",
    cadence: "/month",
    setup: "Bespoke build — scoped per project",
    featured: false,
    headline: "A personal AI assistant for every person on your team.",
    includes: [
      "A personal assistant agent for every team member",
      "Each assistant learns the person's role, tools & style",
      "Inbox triage, drafting, research & follow-ups handled",
      "Role-specific automations across every department",
      "Dedicated build team & quarterly roadmap",
      "New agents rolled out as your needs evolve",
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
            No per-seat fees. No surprise token bills. Just a flat monthly rate that covers
            building, running, and optimising your entire AI operation — so you see outcomes, not
            overhead. Prices in AUD ex GST.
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

              <p className="mt-5 rounded-lg bg-brand/10 px-3 py-2.5 text-sm font-semibold text-foreground">
                {p.headline}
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
                  const isHeading = f.startsWith("Everything in");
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
          Not sure which tier you need? The Agent Audit answers that for you — we'll map the right
          outcomes to your actual workflows and recommend the right plan.
        </p>
      </div>
    </section>
  );
}
