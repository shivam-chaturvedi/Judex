import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { CONTEST_SCHEDULE } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/schedule")({
  head: () => ({ meta: [{ title: "Schedule — AXIS Host" }] }),
  component: Schedule,
});

function Schedule() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        eyebrow="Schedule"
        title="Timeline of events"
        description="Once a contest is created, the schedule is fixed. Each milestone below triggers an automatic email notification to every assigned judge."
      />

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Milestones · {CONTEST_SCHEDULE.length}
          </p>
          <StatusBadge tone="info">Read-only</StatusBadge>
        </header>
        <ol className="relative divide-y divide-border">
          {CONTEST_SCHEDULE.map((m, i) => (
            <li key={i} className="grid grid-cols-[160px_1fr_auto] items-start gap-4 px-5 py-4">
              <div>
                <p className="font-mono text-xs tabular-nums">{m.time}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Step {(i + 1).toString().padStart(2, "0")}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.detail}</p>
              </div>
              {m.notify && (
                <span className="inline-flex items-center gap-1.5 border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <Mail className="size-3" strokeWidth={1.5} /> Email
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
