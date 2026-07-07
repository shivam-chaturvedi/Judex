import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";

export const Route = createFileRoute("/_layout/flagged")({
  head: () => ({
    meta: [
      { title: "AI-Flagged Submissions — Judge Console" },
      { name: "description", content: "Submissions flagged by the AI integrity system, awaiting judge action." },
    ],
  }),
  component: Flagged,
});

const flags = [
  { code: "SUB-2203", name: "Marcus Okafor", title: "Quantum Lattice Compression", reason: "Source overlap with SUB-1987", confidence: 0.78, violations: 1, uploads: "enabled", action: "review" },
  { code: "SUB-2199", name: "Tomás Herrera", title: "Latent Diffusion Audit Framework", reason: "AI-generated text likelihood", confidence: 0.91, violations: 2, uploads: "disabled", action: "case" },
  { code: "SUB-2186", name: "Aaliyah Bah", title: "Genome Variant Pipeline", reason: "Citation manipulation suspected", confidence: 0.62, violations: 1, uploads: "enabled", action: "review" },
  { code: "SUB-2174", name: "Kenji Mori", title: "Edge ML Compiler Patches", reason: "Repository fingerprint match", confidence: 0.84, violations: 2, uploads: "disabled", action: "case" },
  { code: "SUB-2168", name: "Selma Eriksson", title: "Hydrogel Microactuators", reason: "Image reuse from public dataset", confidence: 0.55, violations: 1, uploads: "enabled", action: "review" },
];

function Flagged() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Integrity · Active flags"
        title="AI-Flagged Submissions"
        description="Submissions surfaced by the integrity model. Judges retain full authority to confirm or dismiss each flag."
      />

      <div className="grid gap-px bg-border md:grid-cols-3">
        <div className="bg-card p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Open flags</p>
          <p className="mt-2 text-2xl font-light tabular-nums">9</p>
        </div>
        <div className="bg-card p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Second violations</p>
          <p className="mt-2 text-2xl font-light tabular-nums text-destructive">4</p>
        </div>
        <div className="bg-card p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Average confidence</p>
          <p className="mt-2 text-2xl font-light tabular-nums">0.74</p>
        </div>
      </div>

      <ul className="space-y-3">
        {flags.map((f) => (
          <li key={f.code} className="border border-border bg-card">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs">{f.code}</span>
                  <span className="text-sm font-medium">{f.name}</span>
                  <span className="text-sm text-muted-foreground">— {f.title}</span>
                </div>
                <p className="mt-1 text-sm text-foreground/75">Reason: {f.reason}</p>
              </div>
              <div className="flex items-center gap-2">
                {f.violations >= 2 ? (
                  <StatusBadge tone="danger">2nd Violation</StatusBadge>
                ) : (
                  <StatusBadge tone="warning">1st Flag</StatusBadge>
                )}
                {f.uploads === "disabled" ? (
                  <StatusBadge tone="danger">Uploads Disabled</StatusBadge>
                ) : (
                  <StatusBadge tone="muted">Uploads Enabled</StatusBadge>
                )}
              </div>
            </div>
            <div className="grid gap-px bg-border md:grid-cols-4">
              <div className="bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">AI Confidence</p>
                <p className="mt-1 font-mono text-base tabular-nums">{(f.confidence * 100).toFixed(0)}%</p>
                <div className="mt-2 h-1 w-full bg-muted">
                  <div className="h-full bg-foreground/70" style={{ width: `${f.confidence * 100}%` }} />
                </div>
              </div>
              <div className="bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Violations</p>
                <p className="mt-1 font-mono text-base tabular-nums">{f.violations} / 2</p>
              </div>
              <div className="bg-card p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Status</p>
                <p className="mt-1 text-sm">
                  {f.action === "case" ? "Case file generated · awaiting review" : "Awaiting judge decision"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 bg-card p-4">
                <button className="border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
                  Confirm
                </button>
                <button className="border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
                  Dismiss
                </button>
                <button className="border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
                  Unlock
                </button>
                <button className="border border-border bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
                  Escalate
                </button>
                <button className="border border-foreground bg-foreground px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-background hover:bg-foreground/90">
                  Send Feedback
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
