import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "1,900",
    cadence: "/month",
    tagline: "For solo operators & small teams",
    featured: false,
    includes: [
      "Up to 5 personal assistant agents",
      "2 team / business agents",
      "Human fact-checking on all outputs",
      "Token-cost management & reporting",
      "Email & chat support",
      "Monthly optimisation review",
    ],
  },
  {
    name: "Growth",
    price: "3,900",
    cadence: "/month",
    tagline: "For growing teams that live in AI",
    featured: true,
    includes: [
      "Up to 20 personal assistant agents",
      "10 team / business agents",
      "Priority human-in-the-loop approvals",
      "Advanced token-cost optimisation",
      "Custom agent builds & automations",
      "Dedicated automation lead",
      "Fortnightly strategy sessions",
    ],
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "",
    tagline: "For multi-team & enterprise",
    featured: false,
    includes: [
      "Unlimited personal & business agents",
      "Custom integrations & API automations",
      "Dedicated fact-checking team",
      "SLA-backed response times",
      "Quarterly roadmap & new agent rollout",
      "On-site onboarding (where applicable)",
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
            <span className="text-muted-foreground">Everything managed for you.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            No per-agent fees. No surprise token bills. Just a flat monthly
            rate that covers building, running, and optimising your entire AI
            operation. Prices in AUD ex GST.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8",
                p.featured
                  ? "border-brand bg-brand/5 shadow-xl shadow-brand/10 lg:-mt-4 lg:mb-4"
                  : "border-border bg-card",
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-foreground">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-foreground">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-black text-foreground">
                  {p.price === "Custom" ? "Custom" : `$${p.price}`}
                </span>
                {p.cadence && (
                  <span className="pb-1 text-sm text-muted-foreground">
                    {p.cadence}
                  </span>
                )}
              </div>

              <Button
                size="lg"
                onClick={scrollToBooking}
                className={cn(
                  "mt-6 h-11 rounded-lg text-base font-bold",
                  p.featured
                    ? "bg-brand text-brand-foreground hover:bg-brand-glow"
                    : "bg-foreground text-background hover:bg-foreground/90",
                )}
              >
                Book your Agent Audit
              </Button>

              <ul className="mt-8 space-y-3.5">
                {p.includes.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Not sure which plan? The Agent Audit answers that for you — we'll
          recommend the right fit based on your actual workflows.
        </p>
      </div>
    </section>
  );
}