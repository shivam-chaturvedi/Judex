import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Lock } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { CONTESTANTS, CRITERIA, PRIZE_POOL, useContestEnded } from "@/lib/mock-data";

export const Route = createFileRoute("/_layout/scoring")({
  head: () => ({
    meta: [
      { title: "Final Marking — Judge Console" },
      { name: "description", content: "Final marking sheet, unlocked when the host ends the contest." },
    ],
  }),
  component: FinalMarking,
});

type ScoreRow = Record<string, string> & { award?: string };

function FinalMarking() {
  const [ended] = useContestEnded();
  const [scores, setScores] = useState<Record<string, ScoreRow>>({});

  const award_options = useMemo(() => ["—", ...PRIZE_POOL.map((p) => p.title)], []);

  const setCell = (cid: string, key: string, val: string) =>
    setScores((s) => ({ ...s, [cid]: { ...(s[cid] ?? {}), [key]: val } }));

  if (!ended) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Final Marking"
          title="Locked until the contest ends"
          description="Scores can only be entered after the host officially closes this competition. Until then, judges may review submissions, leave notes, and rank contestants qualitatively."
        />
        <section className="grid place-items-center border border-dashed border-border bg-card p-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="grid size-12 place-items-center border border-border bg-muted">
              <Lock className="size-5" strokeWidth={1.5} />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Awaiting host action
            </p>
            <p className="max-w-md text-sm text-foreground/85">
              The Final Marking sheet will become editable as soon as the host marks the
              competition as officially over. You will be notified when this happens.
            </p>
            <Link
              to="/contestants"
              className="mt-3 border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
            >
              Review contestants instead
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Final Marking · Contest closed"
        title="Final Marking Sheet"
        description="Enter a score for each criterion, and assign an award where applicable. Click a contestant's name to revisit their full submission and note profile."
        actions={
          <>
            <button className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
              Save Draft
            </button>
            <button className="border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background">
              Submit Final Marks
            </button>
          </>
        }
      />

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Marking sheet · {CONTESTANTS.length} contestants
          </p>
          <StatusBadge tone="info">Scale 0–10</StatusBadge>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="w-14 px-4 py-2.5 font-normal">#</th>
                <th className="px-4 py-2.5 font-normal">Contestant</th>
                {CRITERIA.map((c) => (
                  <th key={c.key} className="w-24 px-3 py-2.5 text-center font-normal">
                    {c.label}
                  </th>
                ))}
                <th className="w-44 px-4 py-2.5 font-normal">Award</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CONTESTANTS.map((c, i) => {
                const row = scores[c.id] ?? {};
                return (
                  <tr key={c.id} className="align-middle hover:bg-muted/30">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to="/contestants/$id"
                        params={{ id: c.id }}
                        className="font-medium hover:underline"
                      >
                        {c.name}
                      </Link>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {c.code} · {c.category === "N/A" ? "N/A" : c.category}
                      </p>
                    </td>
                    {CRITERIA.map((cr) => (
                      <td key={cr.key} className="px-3 py-3 text-center">
                        <input
                          type="number"
                          min={0}
                          max={10}
                          step={0.5}
                          value={row[cr.key] ?? ""}
                          onChange={(e) => setCell(c.id, cr.key, e.target.value)}
                          placeholder="—"
                          className="w-16 border border-border bg-background px-2 py-1.5 text-center font-mono text-sm tabular-nums focus:border-foreground focus:outline-none"
                        />
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <select
                        value={row.award ?? "—"}
                        onChange={(e) => setCell(c.id, "award", e.target.value)}
                        className="w-full border border-border bg-background px-2 py-1.5 font-mono text-xs focus:border-foreground focus:outline-none"
                      >
                        {award_options.map((a) => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <p className="border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
        Once submitted, final marks are locked and forwarded to the host for results compilation.
      </p>
    </div>
  );
}
