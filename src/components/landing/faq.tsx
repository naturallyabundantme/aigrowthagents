import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { scrollToBooking } from "./hero";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "What exactly happens in the Agent Audit / Diagnostic session?",
    a: "It's a free 60-minute needs analysis. We walk through your current workflows, tools, and bottlenecks, then map out where AI agents and automations would save you the most time. You'll get a clear, no-jargon picture of what's possible and a rough ROI estimate — whether or not you become a client.",
  },
  {
    q: "How is this different from just using ChatGPT or an automation tool?",
    a: "Those are tools you have to learn, build, and maintain yourself. Growth Monster is a managed service — we do the building, the connecting, the maintenance, and the quality control. You get the benefits of AI without adding another thing to your team's plate.",
  },
  {
    q: "What tools and platforms do your agents connect to?",
    a: "Most popular CRM, email, calendar, document, project management, and communication tools — including Google Workspace, Microsoft 365, Slack, HubSpot, Notion, Airtable, and more. If you use it, we can almost certainly connect to it. Tell us your stack in the audit and we'll confirm.",
  },
  {
    q: "How does the human-in-the-loop quality control actually work?",
    a: "Every agent output passes through a defined quality gate before it goes live. For low-risk tasks that's automated checks; for client-facing or sensitive work, a human fact-checker reviews and approves it. You set the threshold — fully automated, always-approve, or somewhere in between.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "No. Plans are month-to-month. We earn your business every month by keeping your agents running well, not by trapping you in a 12-month commitment. You can pause or cancel with 30 days' notice.",
  },
  {
    q: "What if an agent makes a mistake?",
    a: "Our human fact-checkers catch the vast majority before anything ships. If something does slip through, we own it — we fix it, tell you, and tighten the process so it doesn't happen again. Accountability is the whole point of a managed service.",
  },
  {
    q: "How fast can you get started after the audit?",
    a: "Most teams have their first agents live within the first week. We prioritise the quick wins identified in the audit so you see value fast, then layer in more complex automations over the first month.",
  },
  {
    q: "Do I need to be tech-savvy?",
    a: "Not at all. That's the entire premise — you don't need to understand AI, automation logic, or API connections. You tell us the outcomes you want; we handle the rest and report back in plain English.",
  },
  {
    q: "Can we run this in-house instead of having you manage it?",
    a: "Yes. Our in-house build installs the full system inside your business, helps you hire the right people, trains your team, and sets up your agents so you can run it 100% yourself — typically up and running with your own team in 90 days. It starts with the same free Agent Audit, where we scope the install, the hires and the training plan.",
  },
];

const objections = [
  {
    fear: '"AI feels risky — I\'ve been burned before."',
    answer:
      "Fair. That's why every output is human-checked before it ships and you set the approval thresholds. You're never one bad automation away from embarrassment.",
  },
  {
    fear: '"I don\'t have time to set all this up."',
    answer:
      "You don't. We do. The entire point of a managed plan is that you don't lift a finger beyond telling us what you want done.",
  },
  {
    fear: '"I don\'t know which agents I actually need."',
    answer:
      "That's what the Agent Audit solves. You'll leave it knowing exactly which agents earn their keep in your business — no guessing.",
  },
  {
    fear: '"What if it\'s too expensive?"',
    answer:
      "Most clients save more in reclaimed hours than the subscription costs — often within the first month. It's a flat monthly rate with no surprise bills, so the cost stays predictable.",
  },
];

export function FaqSection() {
  return (
    <section className="bg-muted/40 py-24 md:py-32" id="faq">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Questions & concerns
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            The honest answers
          </h2>
        </div>

        {/* Objection handling */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {objections.map((o) => (
            <div key={o.fear} className="rounded-2xl border border-border bg-background p-6">
              <p className="font-display text-lg font-bold text-foreground">{o.fear}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.answer}</p>
            </div>
          ))}
        </div>

        {/* FAQ accordion */}
        <div className="mt-14">
          <h3 className="mb-6 text-center font-display text-2xl font-bold text-foreground">
            Frequently asked questions
          </h3>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-background px-5"
              >
                <AccordionTrigger className="font-display text-base font-semibold text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-14 text-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="bg-brand text-brand-foreground hover:bg-brand-glow h-12 rounded-lg px-8 text-base font-bold"
          >
            Still curious? Ask us in the audit →
          </Button>
        </div>
      </div>
    </section>
  );
}
