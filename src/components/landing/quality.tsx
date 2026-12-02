import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";

export function QualitySection() {
  return (
    <section className="bg-foreground text-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand">
              The Growth Monster promise
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Human-in-the-loop, every time.
            </h2>
            <p className="mt-6 text-lg text-background/75">
              AI is fast. It's not careful. So every agent we run has a real
              human fact-checker in the loop — approving key outputs,
              catching the hallucinations, and keeping your brand voice intact.
              You get the speed of AI with the judgement of a person who cares.
            </p>

            <div className="mt-10 space-y-6">
              <Promise
                step="Review"
                title="Fact-checked before it ships"
                body="No agent sends a client email, proposal, or report without a human eye. We catch the 2% that's wrong before it touches your reputation."
              />
              <Promise
                step="Approve"
                title="You set the guardrails"
                body="Decide what's fully automated and what needs sign-off. Sensitive actions always ask for your approval first — you're never surprised."
              />
              <Promise
                step="Improve"
                title="It gets better every month"
                body="We tune prompts, retrain on your corrections, and prune what isn't working. Your agents compound in quality over time — they don't decay."
              />
            </div>
          </div>

          <div className="rounded-3xl border border-background/15 bg-background/5 p-8 md:p-12">
            <h3 className="font-display text-xl font-bold text-brand">
              What you never worry about again
            </h3>
            <ul className="mt-6 space-y-4">
              {[
                "An AI sending something embarrassing to a client",
                "Confidently wrong numbers in a proposal",
                "Off-brand tone or voice in outbound messages",
                "Agents drifting from their original behaviour",
                "No-one noticing when something breaks",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-background/80">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-black text-brand-foreground">
                    ✕
                  </span>
                  <span className="line-through decoration-brand/60">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-brand/10 p-5">
              <p className="text-sm font-semibold text-brand">
                Quality is the product. Not a nice-to-have.
              </p>
            </div>
          </div>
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

function Promise({
  step,
  title,
  body,
}: {
  step: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-brand-foreground">
          {step[0]}
        </span>
        <div className="mt-2 w-px flex-1 bg-background/15 last:hidden" />
      </div>
      <div className="pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-brand">
          {step}
        </span>
        <h4 className="mt-1 font-display text-lg font-bold text-background">
          {title}
        </h4>
        <p className="mt-2 text-sm text-background/65">{body}</p>
      </div>
    </div>
  );
}