import { createFileRoute } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { HOST_CONTESTS, useContestEnded } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/")({
  head: () => ({
    meta: [{ title: "Overview — AXIS Host" }],
  }),
  component: Overview,
});

function Overview() {
  const { id } = Route.useParams();
  const contest = HOST_CONTESTS.find((c) => c.id === id) ?? HOST_CONTESTS[0];
  const [ended, setEnded] = useContestEnded();
  const live = contest.status === "live" && !ended;
  const locked = contest.status === "live" || contest.status === "closed" || ended;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        eyebrow={`Contest · ${contest.id.toUpperCase()}`}
        title={contest.title}
        description={`${contest.category} · Starts ${contest.startsAt}`}
        actions={
          live ? (
            <button
              onClick={() => setEnded(true)}
              className="border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
            >
              End Contest · Open Final Marking
            </button>
          ) : ended ? (
            <button
              onClick={() => setEnded(false)}
              className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
            >
              Reopen Contest
            </button>
          ) : null
        }
      />

      {locked && (
        <div className="flex items-center gap-3 border border-border bg-muted/50 px-4 py-3">
          <Lock className="size-4 text-muted-foreground" strokeWidth={1.5} />
          <div>
            <p className="text-sm font-medium">Contest is {ended ? "closed" : "live"} — configuration is locked.</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Schedule, judges, criteria, and prizes cannot be edited while the contest is in progress.
            </p>
          </div>
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <Stat label="Status" value={ended ? "Closed" : contest.status} />
        <Stat label="Contestants" value={String(contest.contestants)} />
        <Stat
          label="Judges"
          value={`${contest.judgesAccepted} / ${contest.judgesAssigned}`}
          sub="Accepted / assigned"
        />
      </section>

      <section className="border border-border bg-card p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Description
        </p>
        {locked ? (
          <p className="mt-2 text-sm text-foreground/85">
            A national-level competition recognising original research and innovation by undergraduate teams across six categories.
          </p>
        ) : (
          <textarea
            rows={4}
            defaultValue="A national-level competition recognising original research and innovation by undergraduate teams across six categories."
            className="mt-2 w-full resize-none border border-border bg-background p-3 text-sm focus:border-foreground focus:outline-none"
          />
        )}
      </section>

      <section className="border border-border bg-card p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Current state
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          {ended ? (
            <StatusBadge tone="muted">Final marking open to judges</StatusBadge>
          ) : live ? (
            <StatusBadge tone="success">Judging in progress</StatusBadge>
          ) : (
            <StatusBadge tone="info">Awaiting start</StatusBadge>
          )}
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Round 03 · Deliberation
          </span>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-border bg-card p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-light tracking-tight capitalize">{value}</p>
      {sub && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {sub}
        </p>
      )}
    </div>
  );
}
