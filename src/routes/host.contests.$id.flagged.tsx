import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, User } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { HOST_FLAGGED } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/flagged")({
  head: () => ({ meta: [{ title: "Flagged — AXIS Host" }] }),
  component: Flagged,
});

function Flagged() {
  const [filter, setFilter] = useState<"All" | "Judge-flagged" | "AI-flagged">("All");

  const rows = HOST_FLAGGED.filter((f) => {
    if (filter === "All") return true;
    if (filter === "Judge-flagged") return f.sourceKind === "judge";
    return f.sourceKind === "ai";
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        eyebrow="Flagged"
        title="Integrity & judge flags"
        description="Submissions raised by judges or surfaced automatically by AI integrity checks at 90% likelihood or higher."
      />

      <div className="flex items-center gap-2">
        <div className="flex border border-border bg-card font-mono text-[10px] uppercase tracking-wider">
          {(["All", "Judge-flagged", "AI-flagged"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 ${filter === f ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Showing · {rows.length} of {HOST_FLAGGED.length}
          </p>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Flag</th>
              <th className="px-5 py-2.5 font-normal">Contestant</th>
              <th className="px-5 py-2.5 font-normal">Submission</th>
              <th className="px-5 py-2.5 font-normal">Reason</th>
              <th className="px-5 py-2.5 font-normal">Source</th>
              <th className="px-5 py-2.5 text-right font-normal">Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((f, i) => (
              <tr key={f.id} className="hover:bg-muted/40">
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </td>
                <td className="px-5 py-2.5 font-mono text-xs">{f.id}</td>
                <td className="px-5 py-2.5 font-medium">{f.contestant}</td>
                <td className="px-5 py-2.5 font-mono text-xs">{f.submission}</td>
                <td className="px-5 py-2.5 text-foreground/80">{f.reason}</td>
                <td className="px-5 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    {f.sourceKind === "ai" ? (
                      <Sparkles className="size-3 text-muted-foreground" strokeWidth={1.5} />
                    ) : (
                      <User className="size-3 text-muted-foreground" strokeWidth={1.5} />
                    )}
                    {f.source}
                  </span>
                </td>
                <td className="px-5 py-2.5 text-right">
                  {f.sourceKind === "ai" ? (
                    <StatusBadge tone="danger">AI {f.signal}</StatusBadge>
                  ) : (
                    <StatusBadge tone="warning">{f.signal}</StatusBadge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
