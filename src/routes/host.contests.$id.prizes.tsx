import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { PRIZE_POOL } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/prizes")({
  head: () => ({ meta: [{ title: "Prizes — AXIS Host" }] }),
  component: Prizes,
});

function Prizes() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        eyebrow="Prizes"
        title="Award categories"
        description="The award list judges can choose from on the final marking sheet."
      />
      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Prize pool · {PRIZE_POOL.length}
          </p>
          <StatusBadge tone="info">Read-only</StatusBadge>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Title</th>
              <th className="px-5 py-2.5 font-normal">Reward</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PRIZE_POOL.map((p, i) => (
              <tr key={p.title}>
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </td>
                <td className="px-5 py-2.5 font-medium">{p.title}</td>
                <td className="px-5 py-2.5 font-mono text-xs">{p.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
