import { createFileRoute } from "@tanstack/react-router";
import { FileText, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { MOCK_CRITERIA_EXTRACTED } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/rules")({
  head: () => ({ meta: [{ title: "Rules & Criteria — AXIS Host" }] }),
  component: RulesCriteria,
});

function RulesCriteria() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        eyebrow="Rules & criteria"
        title="Reference documents"
        description="The rules PDF is organised by AI and surfaced to judges through the assistant. Criteria below are what judges see on the final marking sheet."
      />

      <section className="grid gap-4 md:grid-cols-2">
        <DocCard name="contest_rules_v3.pdf" size="184 KB" note="Indexed by AI for the judge assistant" />
        <DocCard name="judging_criteria_v2.pdf" size="92 KB" note="Parsed into the criteria table below" />
      </section>

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Judging criteria
          </p>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <Sparkles className="size-3" strokeWidth={1.5} /> AI-extracted
          </span>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Criterion</th>
              <th className="px-5 py-2.5 font-normal">Description</th>
              <th className="px-5 py-2.5 text-right font-normal">Weight</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MOCK_CRITERIA_EXTRACTED.map((c, i) => (
              <tr key={c.key}>
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </td>
                <td className="px-5 py-2.5 font-medium">{c.label}</td>
                <td className="px-5 py-2.5 text-foreground/80">{c.summary}</td>
                <td className="px-5 py-2.5 text-right font-mono text-xs tabular-nums">{c.weight}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex items-center justify-end">
        <StatusBadge tone="info">Read-only while contest is live</StatusBadge>
      </div>
    </div>
  );
}

function DocCard({ name, size, note }: { name: string; size: string; note: string }) {
  return (
    <div className="flex items-start gap-3 border border-border bg-card p-4">
      <FileText className="mt-0.5 size-5 text-muted-foreground" strokeWidth={1.5} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{name}</p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{size} · PDF</p>
        <p className="mt-2 text-xs text-muted-foreground">{note}</p>
      </div>
    </div>
  );
}
