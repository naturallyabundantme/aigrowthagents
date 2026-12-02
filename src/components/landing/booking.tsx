import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const teamSize = String(data.get("teamSize") || "");
    const tools = String(data.get("tools") || "").trim();
    if (!name || !email) {
      toast.error("Please add your name and email so we can confirm your slot.");
      return;
    }
    setSubmitted(true);
    toast.success("Audit request received — we'll be in touch within one business day.");
    form.reset();
  }

  return (
    <section
      id="book-audit"
      className="relative overflow-hidden bg-foreground text-background"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground to-brand/10" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-2 lg:px-10">
        {/* Copy */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Your Agent Audit
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Book your free
            <br />
            Agent Diagnostic.
          </h2>
          <p className="mt-6 max-w-md text-lg text-background/75">
            A 30-minute needs analysis. We map your workflows, find your quick
            wins, and tell you exactly which agents will move the needle — no
            pressure, no jargon, no obligation.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              "A clear picture of what AI can do for your team",
              "An honest ROI estimate for your top agents",
              "Quick-win automations you could ship in week one",
              "A recommended plan that fits your team — not ours",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-background/85">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-black text-brand-foreground">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-background/15 bg-background/5 p-5">
            <p className="text-sm text-background/60">
              <span className="font-bold text-brand">No card required.</span>{" "}
              If we're not the right fit, you still walk away with a roadmap.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-background/15 bg-background p-8 text-foreground md:p-10">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-3xl">
                ✓
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">
                You're on the list.
              </h3>
              <p className="mt-3 text-muted-foreground">
                We've received your audit request and will reach out within
                one business day to lock in your 30-minute session.
              </p>
            </div>
          ) : (
            <>
              <h3 className="font-display text-xl font-bold">
                Claim your Agent Audit
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Takes 60 seconds. We'll confirm by email.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Field label="Your name" name="name" placeholder="Jordan Smith" />
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  placeholder="jordan@yourcompany.com.au"
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Team size
                  </label>
                  <select
                    name="teamSize"
                    className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand"
                    defaultValue=""
                  >
                    <option value="" disabled>Select…</option>
                    <option>Just me</option>
                    <option>2–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>200+</option>
                  </select>
                </div>
                <Field
                  label="What tools does your team use? (optional)"
                  name="tools"
                  placeholder="Google Workspace, HubSpot, Slack…"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 h-12 w-full rounded-lg bg-brand text-base font-bold text-brand-foreground hover:bg-brand-glow"
                >
                  Book my Agent Audit →
                </Button>
                <p className="pt-2 text-center text-xs text-muted-foreground">
                  We'll only use your details to arrange the audit. No spam.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-brand"
      />
    </div>
  );
}