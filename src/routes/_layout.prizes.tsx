import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";

export const Route = createFileRoute("/_layout/prizes")({
  head: () => ({
    meta: [
      { title: "Prize Assignment — Judge Console" },
      { name: "description", content: "Assign final titles and prizes to contestants based on scores and judge deliberation." },
    ],
  }),
  component: Prizes,
});

const titles = [
  "Champion",
  "First Runner-Up",
  "Best Research",
  "Best Innovation",
  "Best Speaker",
  "Most Improved",
  "Best Technical Execution",
  "Honourable Mention",
  "—",
];

const rows = [
  { rank: 1, name: "Adaobi Nnamdi", score: 74, ai: "Most consistent across rounds; methodology mature.", note: "Shortlist for Champion (Voss, Larsen).", integrity: "clean", suggested: "Champion", assigned: "Champion" },
  { rank: 2, name: "Renya Tanaka", score: 71, ai: "Strong novelty; reproducible results.", note: "Lean Best Research.", integrity: "clean", suggested: "Best Research", assigned: "Best Research" },
  { rank: 3, name: "Marcus Okafor", score: 68, ai: "Strong technical depth; minor integrity flag.", note: "Pending integrity outcome.", integrity: "flagged", suggested: "Best Technical Execution", assigned: "—" },
  { rank: 4, name: "Priya Subramanian", score: 66, ai: "Largest improvement delta R1→R3.", note: "Most Improved candidate.", integrity: "clean", suggested: "Most Improved", assigned: "Most Improved" },
  { rank: 5, name: "Lior Avraham", score: 64, ai: "Excellent oral presentation in panel.", note: "Best Speaker recommended.", integrity: "clean", suggested: "Best Speaker", assigned: "Best Speaker" },
  { rank: 6, name: "Hana Kovač", score: 62, ai: "Creative, ambitious framing.", note: "Best Innovation candidate.", integrity: "clean", suggested: "Best Innovation", assigned: "Best Innovation" },
  { rank: 7, name: "Tomás Herrera", score: 59, ai: "Not eligible — under integrity review.", note: "On hold.", integrity: "flagged", suggested: "—", assigned: "—" },
  { rank: 8, name: "Aaliyah Bah", score: 58, ai: "Solid contribution; honourable mention.", note: "Recommend honourable mention.", integrity: "clean", suggested: "Honourable Mention", assigned: "Honourable Mention" },
];

function Prizes() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Final · Awaiting publication"
        title="Prize Assignment"
        description="Assign or revise titles. Assignments are private until results are released."
        actions={
          <>
            <button className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
              Reset
            </button>
            <button className="border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background">
              Lock Assignments
            </button>
          </>
        }
      />

      <section className="border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-2.5 font-normal">Rank</th>
                <th className="px-5 py-2.5 font-normal">Contestant</th>
                <th className="px-5 py-2.5 font-normal">Score</th>
                <th className="px-5 py-2.5 font-normal">AI Summary</th>
                <th className="px-5 py-2.5 font-normal">Judge Notes</th>
                <th className="px-5 py-2.5 font-normal">Integrity</th>
                <th className="px-5 py-2.5 font-normal">Suggested</th>
                <th className="px-5 py-2.5 font-normal">Assigned Title</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.rank} className="align-top">
                  <td className="px-5 py-3 font-mono text-xs">{String(r.rank).padStart(2, "0")}</td>
                  <td className="px-5 py-3 font-medium">{r.name}</td>
                  <td className="px-5 py-3 font-mono tabular-nums">{r.score}</td>
                  <td className="max-w-xs px-5 py-3 text-xs text-foreground/80">{r.ai}</td>
                  <td className="max-w-xs px-5 py-3 text-xs text-foreground/80">{r.note}</td>
                  <td className="px-5 py-3">
                    {r.integrity === "flagged" ? (
                      <StatusBadge tone="warning">Flagged</StatusBadge>
                    ) : (
                      <StatusBadge tone="muted">Clean</StatusBadge>
                    )}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.suggested}</td>
                  <td className="px-5 py-3">
                    <select
                      defaultValue={r.assigned}
                      className="border border-border bg-background px-2 py-1.5 font-mono text-xs"
                    >
                      {titles.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
        Title assignments remain editable until the panel locks the slate. Once locked, changes
        require a recorded justification on the audit log.
      </p>
    </div>
  );
}
