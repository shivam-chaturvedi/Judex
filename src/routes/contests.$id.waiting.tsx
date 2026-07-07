import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { JUDGE_CONTESTS } from "@/lib/mock-data";

export const Route = createFileRoute("/contests/$id/waiting")({
  component: Waiting,
});

function Waiting() {
  const { id } = Route.useParams();
  const contest = JUDGE_CONTESTS.find((c) => c.id === id);
  if (!contest) return <Navigate to="/contests" />;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-6 text-center">
      <div className="flex size-16 items-center justify-center border border-border bg-card">
        <Clock className="size-7 text-muted-foreground" strokeWidth={1.25} />
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Awaiting host · Contest not yet open
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">{contest.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The judging console will unlock once the host marks this competition as started.
        </p>
      </div>

      <div className="grid w-full grid-cols-3 gap-px border border-border bg-border">
        {[
          ["Starts at", contest.startsAt],
          ["Category", contest.category],
          ["Contestants", `${contest.contestants}`],
        ].map(([k, v]) => (
          <div key={k} className="bg-card px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
            <p className="mt-1 text-sm font-medium">{v}</p>
          </div>
        ))}
      </div>

      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        Judges' tools — submissions, notes, scoring, ranking — remain locked until then.
      </p>

      <Link
        to="/contests"
        className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
      >
        <ArrowLeft className="size-3" strokeWidth={1.5} /> Back to home
      </Link>
    </div>
  );
}
