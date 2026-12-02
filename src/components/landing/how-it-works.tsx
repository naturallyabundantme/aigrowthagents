import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "01",
    title: "Diagnose",
    tagline: "Your Agent Audit session",
    body: "We run a 30-minute Agent Diagnostic — a proper needs analysis. We map your workflows, find where AI saves the most time, and spot the quick wins. You leave with a clear picture of what's possible, whether or not you sign on.",
    points: [
      "Workflow audit across your tools",
      "Honest ROI estimate per agent",
      "Quick-win opportunities identified",
    ],
  },
  {
    num: "02",
    title: "Build",
    tagline: "Your agents, set up right",
    body: "We design and deploy your personal assistant agents and team/business agents — connected to your CRM, inbox, docs, and calendar. Every agent is built for your business, not a generic template.",
    points: [
      "Personal assistant + business agents",
      "Connected to your existing stack",
      "Automations wired up end-to-end",
    ],
  },
  {
    num: "03",
    title: "Manage",
    tagline: "Ongoing, done-for-you",
    body: "This is where most providers ghost. We keep running your agents — monitoring quality, managing token costs, updating prompts, and adding new automations as your business grows. You get a team that owns the outcome, not a one-off build.",
    points: [
      "Human fact-checkers on every output",
      "Token-cost management & cost alerts",
      "Monthly optimisation + new agents",
    ],
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-muted/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            How it works
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Diagnose. Build. Manage.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A done-for-you service, not another tool for your team to learn.
          </p>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              {i < steps.length - 1 && (
                <div className="absolute top-8 left-0 hidden h-px w-full bg-gradient-to-r from-border to-transparent lg:block" />
              )}
              <div className="relative flex flex-col rounded-3xl border border-border bg-background p-8">
                <span className="font-display text-5xl font-black text-brand">
                  {s.num}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand">{s.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                        ✓
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="bg-brand text-brand-foreground hover:bg-brand-glow h-12 rounded-lg px-8 text-base font-bold"
          >
            Book your Agent Audit →
          </Button>
        </div>
      </div>
    </section>
  );
}