/**
 * "Set up & managed for you" — replaces the old token-cost section.
 *
 * The message here is the core of the offer: we build the AI agents, we wire
 * up the automated systems, and we keep them running. Token cost is not the
 * story — managed setup and ongoing management is.
 */
export function ManagedAutomationSection() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-muted/40 p-8 md:p-12">
            <span className="font-display text-sm font-bold uppercase tracking-widest text-brand">
              Set up & managed for you
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
              We build the agents. We wire up the automations. We keep them running.
            </h3>
            <p className="mt-5 text-muted-foreground">
              The hard part of AI isn't buying a tool — it's setting it up, connecting it to your
              stack, and keeping it working as things change. That's the work we do for you, so your
              team gets the results without becoming AI engineers.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <Metric value="Week 1" label="First agents live for most teams" />
              <Metric value="End-to-end" label="Build, connect, run & maintain" />
              <Metric value="0" label="Tools your team has to learn" />
              <Metric value="Ongoing" label="Automations updated as you grow" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              What &ldquo;managed&rdquo; actually means
            </h3>
            {[
              {
                t: "We set it up",
                b: "Personal assistant agents and business agents, connected to your CRM, inbox, calendar and docs — built for your workflows, not a template.",
              },
              {
                t: "We wire it together",
                b: "Your whole stack connected end-to-end, so data flows and tasks move between tools without anyone copy-pasting.",
              },
              {
                t: "We keep it running",
                b: "When a tool updates or a process changes, we fix it. You don't open a ticket or rebuild a workflow — it just keeps working.",
              },
              {
                t: "We improve it",
                b: "Every month we tune prompts, add new automations, and prune what isn't pulling its weight. Your system compounds in value.",
              },
            ].map((item) => (
              <div key={item.t} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-2">
                  <span className="text-brand">◆</span>
                  <h4 className="font-display font-bold text-foreground">{item.t}</h4>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.b}</p>
              </div>
            ))}
            <p className="text-xs leading-relaxed text-muted-foreground">
              AI adoption has more than doubled since 2017, with around half of organisations now
              using AI in at least one business function.{" "}
              <span className="font-medium text-foreground/70">
                Source: McKinsey, The State of AI, 2023.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <div className="font-display text-2xl font-black text-brand">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
