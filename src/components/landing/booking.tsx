import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { WAVING_MONSTER_LOGO_URL } from "@/lib/brand";
import {
  AUDIT_CALENDAR_ID,
  AUDIT_LOCATION_ID,
  CUSTOM_FIELD_TEAM_SIZE,
  CUSTOM_FIELD_TOOLS,
  fetchCalendarFreeSlots,
  formatSlotLabel,
  submitCalendarBooking,
  type FreeSlotsResponse,
} from "@/lib/booking";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_ID,
  LOCATION_ID,
  PROJECT_ID,
} from "@/lib/tracking";

const TEAM_SIZES = ["Just me", "2–10", "11–50", "51–200", "200+"];

// Build the list of the next 14 days (from today) for the date selector.
function buildDayOptions(): { key: string; label: string; value: number }[] {
  const days: { key: string; label: string; value: number }[] = [];
  const fmt = new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });
  const fmtFull = new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });
  const fmtKey = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    days.push({
      key: fmtKey.format(d),
      label: `${fmt.format(d)} (${fmtFull.format(d)})`,
      value: d.getTime(),
    });
  }
  return days;
}

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  const dayOptions = useMemo(buildDayOptions, []);
  const [selectedDayKey, setSelectedDayKey] = useState<string>(() => dayOptions[0]?.key ?? "");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [allSlots, setAllSlots] = useState<FreeSlotsResponse>({});

  const selectedDay = dayOptions.find((d) => d.key === selectedDayKey);

  // Fetch availability for the 14-day window on mount.
  const loadAvailability = useCallback(async () => {
    setLoadingSlots(true);
    setSlotsError(null);
    try {
      const firstDay = dayOptions[0];
      const lastDay = dayOptions[dayOptions.length - 1];
      if (!firstDay || !lastDay) return;
      const start = firstDay.value;
      const end = lastDay.value + 24 * 60 * 60 * 1000;
      const data = await fetchCalendarFreeSlots(AUDIT_CALENDAR_ID, start, end);
      setAllSlots(data);
    } catch {
      setSlotsError(
        "We couldn't load live availability right now — you can still request a session below and we'll confirm by email.",
      );
    } finally {
      setLoadingSlots(false);
    }
  }, [dayOptions]);

  useEffect(() => {
    void loadAvailability();
  }, [loadAvailability]);

  // Reset selected slot when the day changes.
  useEffect(() => {
    setSelectedSlot(null);
  }, [selectedDayKey]);

  const daySlots = useMemo(() => {
    const entry = allSlots[selectedDayKey];
    return entry?.slots ?? [];
  }, [allSlots, selectedDayKey]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const teamSize = String(data.get("teamSize") || "");
    const tools = String(data.get("tools") || "").trim();

    if (!fullName || !email) {
      toast.error("Please add your name and email so we can confirm your slot.");
      return;
    }
    if (!selectedSlot) {
      toast.error("Please pick an available time slot.");
      return;
    }

    const parts = fullName.split(/\s+/);
    const firstName = parts[0] ?? fullName;
    const lastName = parts.slice(1).join(" ") || firstName;

    setSubmitting(true);
    try {
      await submitCalendarBooking({
        locationId: AUDIT_LOCATION_ID,
        calendarId: AUDIT_CALENDAR_ID,
        firstName,
        lastName,
        email,
        phone,
        selectedSlot,
        customFields: [
          ...(teamSize ? [{ id: CUSTOM_FIELD_TEAM_SIZE, field_value: teamSize }] : []),
          ...(tools ? [{ id: CUSTOM_FIELD_TOOLS, field_value: tools }] : []),
        ],
      });

      // Post form tracking event to CRM
      try {
        const trackingPayload = {
          type: "external_form_submission",
          timestamp: Date.now(),
          formId: "agent-diagnostic-booking-form",
          formData: {
            first_name: firstName,
            last_name: lastName,
            email,
            phone,
          },
          formLabels: {
            first_name: "First Name",
            last_name: "Last Name",
            email: "Work Email",
            phone: "Phone Number",
          },
          url: window.location.href,
          title: document.title,
          path: window.location.pathname,
          userAgent: navigator.userAgent,
          trackingId: TRACKING_ID,
          locationId: LOCATION_ID,
          projectId: PROJECT_ID,
          sessionId: getTrackingSessionId(),
          properties: {
            deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
            source: "ai_studio",
            projectId: PROJECT_ID,
            formName: "Agent Diagnostic Booking Form",
          },
        };

        postTrackingEvent(trackingPayload, {
          customFields: {
            ...(teamSize
              ? {
                  [CUSTOM_FIELD_TEAM_SIZE]: {
                    value: teamSize,
                    label: "Team size",
                  },
                }
              : {}),
            ...(tools
              ? {
                  [CUSTOM_FIELD_TOOLS]: {
                    value: tools,
                    label: "Current tools",
                  },
                }
              : {}),
          },
        });
      } catch {
        // Fire-and-forget — don't block user confirmation
      }

      setSubmitted(true);
      toast.success("Audit booked — check your email for confirmation.");
      form.reset();
    } catch {
      toast.error("Something went wrong booking the slot. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="book-audit" className="relative overflow-hidden bg-foreground text-background">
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
            A 60-minute needs analysis. We map your workflows, find your quick wins, and tell you
            exactly which agents will move the needle — no pressure, no jargon, no obligation.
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
              <span className="font-bold text-brand">No card required.</span> If we're not the right
              fit, you still walk away with a roadmap.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-background/15 bg-background p-8 text-foreground md:p-10">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-6 text-center">
              <div className="relative">
                <img
                  src={WAVING_MONSTER_LOGO_URL}
                  alt="Growth Monster"
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-brand shadow-xl"
                />
                <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-black text-brand-foreground shadow">
                  ✓
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">You're booked in!</h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                We've sent a confirmation to your email with the calendar invite for your 60-minute
                Agent Diagnostic. Talk soon.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <img
                  src={WAVING_MONSTER_LOGO_URL}
                  alt="Growth Monster"
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-brand/60"
                />
                <div>
                  <h3 className="font-display text-xl font-bold">Claim your Agent Audit</h3>
                  <p className="text-xs text-muted-foreground">
                    Free 60-minute diagnostic session • Live availability
                  </p>
                </div>
              </div>

              {/* Availability — date + slot */}
              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Select a day
                  </label>
                  <select
                    value={selectedDayKey}
                    onChange={(e) => setSelectedDayKey(e.target.value)}
                    className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand"
                  >
                    {dayOptions.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Available times
                  </label>
                  {loadingSlots ? (
                    <div className="rounded-lg border border-dashed border-input bg-muted/30 px-3 py-4 text-sm text-muted-foreground">
                      Loading available times…
                    </div>
                  ) : slotsError ? (
                    <div className="rounded-lg border border-dashed border-input bg-muted/30 px-3 py-3 text-xs text-muted-foreground">
                      {slotsError}
                    </div>
                  ) : daySlots.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-input bg-muted/30 px-3 py-4 text-sm text-muted-foreground">
                      No free slots that day — try another day above.
                    </div>
                  ) : (
                    <div className="grid max-h-44 grid-cols-3 gap-2 overflow-y-auto pr-1">
                      {daySlots.map((slot) => {
                        const active = slot === selectedSlot;
                        return (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={
                              "h-9 rounded-lg border text-xs font-semibold transition-colors " +
                              (active
                                ? "border-brand bg-brand text-brand-foreground"
                                : "border-input bg-background text-foreground hover:border-brand")
                            }
                          >
                            {formatSlotLabel(slot)}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Field label="Your name" name="name" placeholder="Jordan Smith" />
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  placeholder="jordan@yourcompany.com.au"
                />
                <Field
                  label="Phone (so we can confirm)"
                  name="phone"
                  type="tel"
                  placeholder="04xx xxx xxx"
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
                    <option value="" disabled>
                      Select…
                    </option>
                    {TEAM_SIZES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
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
                  disabled={submitting || !selectedSlot}
                  className="mt-2 h-12 w-full rounded-lg bg-brand text-base font-bold text-brand-foreground hover:bg-brand-glow disabled:opacity-60"
                >
                  {submitting
                    ? "Booking…"
                    : selectedSlot
                      ? `Book my Agent Audit — ${formatSlotLabel(selectedSlot)}`
                      : "Pick a time above to book"}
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
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-brand"
      />
    </div>
  );
}
