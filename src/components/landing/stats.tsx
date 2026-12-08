/**
 * A cited-stats band shown directly under the hero. Every figure is attributed
 * to a reputable source so the claims carry weight. Keep this file
 * presentation-only — no business logic — so it stays easy to restyle.
 */
export function StatsBand() {
  const stats = [
    {
      value: "70%",
      label: "of workers would delegate as much work as possible to AI to lighten their load.",
      source: "Microsoft Work Trend Index, 2023",
    },
    {
      value: "$4.4T",
      label: "in annual value generative AI could unlock across the global economy.",
      source: "McKinsey, The economic potential of generative AI, 2023",
    },
    {
      value: "~2 hrs",
      label: "a day is all the average sales rep actually spends selling — the rest is admin.",
      source: "HubSpot, State of Sales",
    },
  ];

  return (
    <section className="border-y border-brand/20 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.source}>
              <div className="font-display text-4xl font-black text-brand md:text-5xl">
                {s.value}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-background/80">{s.label}</p>
              <p className="mt-2 text-[11px] uppercase tracking-wider text-background/45">
                Source: {s.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
