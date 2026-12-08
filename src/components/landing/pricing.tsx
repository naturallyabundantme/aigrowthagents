import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  tagline: string;
  /** headline price, e.g. "1,800" */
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
    tagline: "Outreach, fully managed",
    price: "1,800",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$750 setup — waived on a 3-month term",
    featured: false,
    headline: "A steady stream of qualified leads.",
    includes: [
      "Always-on outreach that fills your calendar",
      "Personalised, multi-step sequences that get replies",
      "Warm conversations booked automatically",
      "Clear reporting on what's working",
      "Human fact-checking & approvals on every output",
      "Token-cost management & reporting built in",
    ],
  },
  {
    name: "Growth",
    tagline: "Content engine, fully managed",
    price: "3,400",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$1,500 setup — waived on a 3-month term",
    featured: true,
    badge: "Most popular",
    headline: "Qualified appointments booked on autopilot.",
    includes: [
      "Everything in Starter, plus:",
      "A content engine that runs while you sleep",
      "A live calendar planned around your goals",
      "Social posts, scripts & creative produced for you",
      "Performance reporting on what's driving attention",
      "Priority human-in-the-loop approvals",
    ],
  },
  {
    name: "Scale",
    tagline: "Paid ads, fully managed",
    price: "5,400",
    pricePrefix: "from",
    cadence: "/month",
    setup: "$2,500 setup — waived on a 3-month term",
    featured: false,
    note: "Fair use applies — add-on available.",
    headline: "Custom outcomes — whatever your operation needs.",
    includes: [
      "Everything in Growth, plus:",
      "Meta & Google ads managed end-to-end",
      "Scroll-stopping creative built from your winning hooks",
      "On-brand copy, scripts & variations at scale",
      "Live ad performance & spend reporting",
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

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7",
                p.featured
                  ? "border-brand bg-brand/5 shadow-xl shadow-brand/10 ring-2 ring-brand/40 md:-mt-4 md:mb-4"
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
