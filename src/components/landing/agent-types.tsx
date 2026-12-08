import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";

export function AgentTypesSection() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Two kinds of agents
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            One for every person.
            <br />
            <span className="text-muted-foreground">One for the whole team.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Personal assistant agents */}
          <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15">
                <span className="text-2xl">🧑‍💻</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Personal Assistant Agents
              </h3>
            </div>
            <p className="mt-5 text-muted-foreground">
              An AI assistant for each team member — their own chief of staff that learns how they
              work and takes the busywork off their desk.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Inbox triage & smart drafting",
                "Meeting summaries & action items",
                "Research, scheduling, and follow-ups",
                "Personalised to each person's role & style",
                "Learns from corrections over time",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Team / business agents */}
          <div className="rounded-3xl border-2 border-brand bg-brand/5 p-8 md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Team &amp; Business Agents
              </h3>
            </div>
            <p className="mt-5 text-muted-foreground">
              Shared agents that run the business — the automations that touch multiple people,
              tools, and workflows across your operation.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Content creation — blogs, social, emails, ad copy",
                "Ad management — campaign setup, monitoring & optimisation",
                "SEO optimisation — research, on-page & tracking",
                "Outreach — prospecting, sequencing & follow-ups",
                "Lead routing & CRM enrichment",
                "Cross-tool automation (CRM ↔ docs ↔ inbox)",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="bg-brand text-brand-foreground hover:bg-brand-glow h-12 rounded-lg px-8 text-base font-bold"
          >
            Find out which agents you need →
          </Button>
        </div>
      </div>
    </section>
  );
}
