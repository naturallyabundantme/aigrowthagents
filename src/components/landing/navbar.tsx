import { scrollToBooking } from "./hero";
import { WAVING_MONSTER_LOGO_URL } from "@/lib/brand";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={WAVING_MONSTER_LOGO_URL}
            alt="AI Growth Agents by Growth Monster"
            className="h-10 w-10 rounded-full object-cover ring-2 ring-brand/60"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-foreground">
              AI Growth Agents
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
              by Growth Monster
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#how-it-works"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            How it works
          </a>
          <a
            href="#agents"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Agents
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            FAQ
          </a>
        </nav>
        <button
          onClick={scrollToBooking}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground transition-colors hover:bg-brand-glow"
        >
          Book Agent Audit
        </button>
      </div>
    </header>
  );
}
