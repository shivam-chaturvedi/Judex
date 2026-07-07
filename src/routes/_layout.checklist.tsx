import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { AlertTriangle, Check } from "lucide-react";

export const Route = createFileRoute("/_layout/checklist")({
  head: () => ({
    meta: [
      { title: "Checklist — Judge Console" },
      { name: "description", content: "Track deadlines and reminders for the active competition." },
    ],
  }),
  component: Checklist,
});

interface Item {
  id: string;
  label: string;
  due: string;
  /** if false, system has not detected completion and the judge cannot mark it done */
  systemReady: boolean;
  blockedReason?: string;
}

const initial: Item[] = [
  { id: "integrity", label: "Review AI integrity scan", due: "By 28 Mar · 18:00", systemReady: true },
  { id: "submissions", label: "Open every submission at least once", due: "By 28 Mar · 21:00", systemReady: true },
  { id: "scores", label: "Submit scores for all contestants", due: "By 29 Mar · 12:00", systemReady: false, blockedReason: "12 contestants still un-scored on the system." },
  { id: "notes", label: "Leave at least one note per shortlisted contestant", due: "By 29 Mar · 12:00", systemReady: true },
  { id: "prizes", label: "Confirm prize assignments", due: "By 29 Mar · 18:00", systemReady: false, blockedReason: "3 of 11 titles are still unassigned." },
  { id: "approval", label: "Sign off panel slate", due: "By 30 Mar · 12:00", systemReady: false, blockedReason: "Awaiting prize confirmation." },
];

function Checklist() {
  const [items] = useState(initial);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [warning, setWarning] = useState<string | null>(null);

  const toggle = (item: Item) => {
    if (!item.systemReady && !done[item.id]) {
      setWarning(item.blockedReason ?? "This task hasn't been completed on the system yet and cannot be marked as done.");
      window.setTimeout(() => setWarning(null), 4500);
      return;
    }
    setDone((d) => ({ ...d, [item.id]: !d[item.id] }));
  };

  const completed = Object.values(done).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Progress · ${completed} of ${items.length} complete`}
        title="Checklist"
        description="Reminders and deadlines for this competition. Items blocked by the system cannot be marked done until they're actually finished."
      />

      {warning && (
        <div className="flex items-start gap-3 border border-[color:var(--warning)] bg-[color:var(--warning)]/10 px-4 py-3 text-sm">
          <AlertTriangle className="mt-0.5 size-4 text-[color:var(--warning)]" strokeWidth={1.5} />
          <div>
            <p className="font-medium">Cannot mark as done</p>
            <p className="text-foreground/85">{warning}</p>
          </div>
        </div>
      )}

      <section className="border border-border bg-card">
        <ol className="divide-y divide-border">
          {items.map((it, i) => {
            const isDone = !!done[it.id];
            return (
              <li key={it.id} className="grid grid-cols-[40px_24px_1fr_180px_120px] items-center gap-4 px-5 py-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <button
                  onClick={() => toggle(it)}
                  aria-label={isDone ? "Mark as not done" : "Mark as done"}
                  className={`flex size-5 items-center justify-center border ${
                    isDone
                      ? "border-foreground bg-foreground text-background"
                      : it.systemReady
                        ? "border-border bg-background hover:border-foreground"
                        : "cursor-not-allowed border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {isDone && <Check className="size-3" strokeWidth={2.5} />}
                </button>
                <div>
                  <p className={`text-sm font-medium ${isDone ? "text-muted-foreground line-through" : ""}`}>
                    {it.label}
                  </p>
                  {!it.systemReady && !isDone && (
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Blocked · {it.blockedReason}
                    </p>
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {it.due}
                </span>
                <span className="text-right">
                  {isDone ? (
                    <StatusBadge tone="success">Done</StatusBadge>
                  ) : it.systemReady ? (
                    <StatusBadge tone="muted">Ready</StatusBadge>
                  ) : (
                    <StatusBadge tone="warning">Blocked</StatusBadge>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <p className="border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
        Reminders are also delivered by email as the competition deadline approaches.
      </p>
    </div>
  );
}
