import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero";
import { ProblemSection } from "@/components/landing/problem";
import { HowItWorksSection } from "@/components/landing/how-it-works";
import { AgentTypesSection } from "@/components/landing/agent-types";
import { QualitySection } from "@/components/landing/quality";
import { TokenCostSection } from "@/components/landing/token-cost";
import { PricingSection } from "@/components/landing/pricing";
import { FaqSection } from "@/components/landing/faq";
import { BookingSection } from "@/components/landing/booking";
import { Footer } from "@/components/landing/footer";
import { StickyCta } from "@/components/landing/sticky-cta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Growth Agents — Managed AI for Teams | Growth Monster" },
      {
        name: "description",
        content:
          "Growth Monster sets up and manages AI agents for your team — personal assistant agents and business automations, built and run with human fact-checkers, approvals, and token-cost management on a simple monthly subscription. Book your free Agent Audit.",
      },
      {
        property: "og:title",
        content: "AI Growth Agents — Managed AI for Teams | Growth Monster",
      },
      {
        property: "og:description",
        content:
          "We set up, run, and manage AI agents for your team — with human fact-checkers, approvals, and token-cost control. Book your free Agent Audit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <div id="how-it-works">
          <ProblemSection />
          <HowItWorksSection />
        </div>
        <div id="agents">
          <AgentTypesSection />
          <QualitySection />
          <TokenCostSection />
        </div>
        <PricingSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
      <StickyCta />
      <div className="h-16 md:hidden" />
    </div>
  );
}
