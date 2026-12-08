import { Button } from "@/components/ui/button";
import { WAVING_MONSTER_LOGO_URL } from "@/lib/brand";

const heroImage =
  "https://vibe.filesafe.space/1796180116530588750/assets/bf5a6ce5-f0d1-4d00-b2d0-3474169fbfbb.png";

/**
 * Scroll to the booking section. Kept here so every CTA routes to the same
 * target — the Agent Diagnostic booking form.
 */
export function scrollToBooking() {
  if (typeof document !== "undefined") {
    const el = document.getElementById("book-audit");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      {/* Background image with gradient scrim for legibility */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-60"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/40" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-24 md:py-36 lg:px-10">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-brand/40 bg-brand/10 py-1.5 pr-4 pl-1.5 text-xs font-semibold uppercase tracking-widest text-brand backdrop-blur-sm">
          <img
            src={WAVING_MONSTER_LOGO_URL}
            alt="Growth Monster mascot"
            className="h-7 w-7 rounded-full object-cover ring-1 ring-brand/50"
          />
          <span>Growth Monster — AI Growth Agents</span>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your whole team, <span className="text-brand">supercharged</span> by AI agents — set up
            and managed for you.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-background/80 md:text-xl">
            We build personal assistant agents and business agents for your team, wire up every
            automation, then keep them running with human fact-checkers and approvals — so your AI
            actually works, stays high quality, and keeps delivering month after month.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="h-12 rounded-lg bg-brand px-8 text-base font-bold text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand-glow"
          >
            Book Your Free Agent Audit →
          </Button>
          <span className="text-sm text-background/60">
            A 60-minute Agent Diagnostic session. No card, no commitment.
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-background/70">
          <Stat label="Human-in-the-loop" value="100%" />
          <Stat label="Average task time saved" value="11+ hrs/wk" />
          <Stat label="Agents deployed from" value="Week 1" />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-display text-lg font-bold text-brand">{value}</span>
      <span className="text-background/60">{label}</span>
    </div>
  );
}
