import { WAVING_MONSTER_LOGO_URL } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={WAVING_MONSTER_LOGO_URL}
                alt="Growth Monster"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-brand/60"
              />
              <span className="font-display text-lg font-bold">Growth Monster</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-background/60">
              Managed AI agents for teams that want the upside of automation without the overhead of
              running it. Built, checked, and optimised by humans who care.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-brand">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/60">
              <li>
                <a href="#how-it-works" className="hover:text-background">
                  How it works
                </a>
              </li>
              <li>
                <a href="#agents" className="hover:text-background">
                  Agent types
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-background">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-background">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-brand">
              Get started
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-background/60">
              <li>
                <a href="#book-audit" className="hover:text-background">
                  Book Agent Audit
                </a>
              </li>
              <li>
                <a href="#book-audit" className="hover:text-background">
                  Agent Diagnostic
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-background/10 pt-6 text-xs text-background/40">
          © {new Date().getFullYear()} Growth Monster. AI Growth Agents — managed AI agents on a
          monthly subscription. ABN provided on invoice.
        </div>
      </div>
    </footer>
  );
}
