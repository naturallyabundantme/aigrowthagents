import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";

export function ProblemSection() {
  const pains = [
    {
      icon: "🌀",
      title: "AI tools promise the world — and underdeliver",
      body: "You've bought the subscriptions, watched the demos, and read the threads. But nobody on your team has the time or expertise to actually build, tune, and maintain working AI agents.",
    },
    {
      icon: "⏳",
      title: "Your team is drowning in busywork",
      body: "Inbox triage, meeting notes, lead research, report drafting, scheduling. The work that actually grows your business keeps getting pushed to next week.",
    },
    {
      icon: "💸",
      title: "Token costs are a black box",
      body: "You've got no idea what your AI spend is doing. One runaway agent can quietly burn hundreds of dollars a week before anyone notices.",
    },
    {
      icon: "🤖",
      title: "You don't trust the output",
      body: "A bot drafted a client email that sounded wrong. An agent hallucinated a figure into a proposal. So everything AI touches still gets checked by hand — defeating the purpose.",
    },
    {
      icon: "🧩",
      title: "Nothing is connected",
      body: "Your CRM talks to your email but not your docs. Your automations break every time a tool updates. The pieces are there, but nobody's joined them up.",
    },
    {
      icon: "🚪",
      title: "There's no-one to own it",
      body: "You don't need another hire — you need someone who lives and breathes AI automation, keeps everything running, and is accountable for the results.",
    },
  ];

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            The reality
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            You don't have an AI problem.
            <br />
            <span className="text-muted-foreground">You have a management problem.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            The technology works. What's missing is someone to build it
            properly, keep it honest, and run it like it's theirs.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-2xl">
                {p.icon}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="font-display text-xl font-semibold text-foreground">
            That's exactly what Growth Monster does.
          </p>
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="mt-5 bg-brand text-brand-foreground hover:bg-brand-glow h-12 rounded-lg px-8 text-base font-bold"
          >
            See how it works ↓
          </Button>
        </div>
      </div>
    </section>
  );
}