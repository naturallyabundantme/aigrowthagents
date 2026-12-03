import { scrollToBooking } from "./hero";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden">
      <button
        onClick={scrollToBooking}
        className="h-12 w-full rounded-lg bg-brand font-display text-base font-bold text-brand-foreground transition-colors hover:bg-brand-glow"
      >
        Book your free Agent Audit →
      </button>
    </div>
  );
}
