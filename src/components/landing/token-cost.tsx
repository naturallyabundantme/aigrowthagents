export function TokenCostSection() {
  return (
    <section className="bg-muted/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-background p-8 md:p-12">
            <span className="font-display text-sm font-bold uppercase tracking-widest text-brand">
              Token-cost management
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
              The part nobody else talks about.
            </h3>
            <p className="mt-5 text-muted-foreground">
              AI spend is a utility bill. Left unwatched, it creeps up — a
              chatty agent here, a redundant call there, until you're paying
              triple what you should. We treat your token spend like it's our
              money, because on a managed plan, it is.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <Metric value="−40%" label="Typical token spend reduction in month one" />
              <Metric value="24/7" label="Cost monitoring with spend alerts" />
              <Metric value="$0" label="Surprise bills — ever" />
              <Metric value="1" label="Predictable monthly subscription" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              How we keep costs down without cutting corners
            </h3>
            {[
              {
                t: "Right-sized models",
                b: "We route each task to the cheapest model that does it well. Not everything needs the biggest brain in the rack.",
              },
              {
                t: "Caching & deduplication",
                b: "Repeated queries hit cache, not the API. No agent pays twice for the same answer.",
              },
              {
                t: "Usage dashboards",
                b: "You see exactly what each agent costs and why — in plain English, not a cryptic billing report.",
              },
              {
                t: "Spend guardrails",
                b: "Hard caps per agent with automatic alerts. A runaway agent is caught in minutes, not at month-end.",
              },
            ].map((item) => (
              <div key={item.t} className="rounded-xl border border-border bg-background p-5">
                <div className="flex items-center gap-2">
                  <span className="text-brand">◆</span>
                  <h4 className="font-display font-bold text-foreground">{item.t}</h4>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-4">
      <div className="font-display text-2xl font-black text-brand">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}