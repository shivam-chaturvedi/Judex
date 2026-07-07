import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { JUDGE_CONTESTS } from "@/lib/mock-data";

export const Route = createFileRoute("/contests/")({
  head: () => ({
    meta: [
      { title: "Assigned Contests — AXIS Judge" },
      { name: "description", content: "Open the competitions you have been assigned to as a judge." },
    ],
  }),
  component: JudgeHome,
});

function statusBadge(s: string) {
  if (s === "live") return <StatusBadge tone="success">Live</StatusBadge>;
  if (s === "scheduled") return <StatusBadge tone="info">Scheduled</StatusBadge>;
  return <StatusBadge tone="muted">Closed</StatusBadge>;
}

function JudgeHome() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        eyebrow="Assigned to you"
        title="Your contests"
        description="Open a contest to view its details and enter the judging console once it's live."
      />

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Contests · {JUDGE_CONTESTS.length}
          </p>
        </header>
        <ul className="divide-y divide-border">
          {JUDGE_CONTESTS.map((c) => (
            <li key={c.id} className="grid grid-cols-[1fr_180px_140px_140px] items-center gap-4 px-5 py-4">
              <div>
                <p className="text-sm font-medium">{c.title}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {c.category} · Starts {c.startsAt}
                </p>
              </div>
              <div>{statusBadge(c.status)}</div>
              <p className="font-mono text-xs text-muted-foreground">{c.contestants} contestants</p>
              <div className="text-right">
                <Link
                  to="/contests/$id"
                  params={{ id: c.id }}
                  className="inline-flex items-center gap-1 border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-foreground hover:text-background"
                >
                  Open <ArrowUpRight className="size-3" strokeWidth={1.5} />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
