import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatCard } from "@/components/judge/StatCard";
import { StatusBadge } from "@/components/judge/StatusBadge";

export const Route = createFileRoute("/_layout/dashboard")({
  head: () => ({
    meta: [
      { title: "Judge Dashboard — AXIS" },
      { name: "description", content: "Overview of competition submissions, AI integrity flags, and pending judge actions." },
    ],
  }),
  component: Dashboard,
});

const queue = [
  { code: "SUB-2204", name: "Adaobi Nnamdi", title: "Adaptive Grid Models for Urban Mobility", time: "12:42 · 28 Mar", ai: "clean", review: "pending" },
  { code: "SUB-2203", name: "Marcus Okafor", title: "Quantum Lattice Compression", time: "12:31 · 28 Mar", ai: "flagged", review: "underReview" },
  { code: "SUB-2202", name: "Renya Tanaka", title: "Bio-Reactive Polymer Coatings", time: "12:08 · 28 Mar", ai: "clean", review: "approved" },
  { code: "SUB-2201", name: "Lior Avraham", title: "Sparse Attention for Edge Devices", time: "11:54 · 28 Mar", ai: "review", review: "pending" },
  { code: "SUB-2200", name: "Priya Subramanian", title: "Carbon Capture Membranes v3", time: "11:30 · 28 Mar", ai: "clean", review: "approved" },
  { code: "SUB-2199", name: "Tomás Herrera", title: "Latent Diffusion Audit Framework", time: "11:02 · 28 Mar", ai: "flagged", review: "locked" },
  { code: "SUB-2198", name: "Hana Kovač", title: "Modular Drone Swarm Control", time: "10:48 · 28 Mar", ai: "clean", review: "pending" },
];

function reviewBadge(s: string) {
  if (s === "approved") return <StatusBadge tone="success">Approved</StatusBadge>;
  if (s === "underReview") return <StatusBadge tone="info">Under Review</StatusBadge>;
  if (s === "locked") return <StatusBadge tone="danger">Locked</StatusBadge>;
  return <StatusBadge tone="muted">Pending</StatusBadge>;
}
function aiBadge(s: string) {
  if (s === "flagged") return <StatusBadge tone="danger">Flagged</StatusBadge>;
  if (s === "review") return <StatusBadge tone="warning">Review</StatusBadge>;
  return <StatusBadge tone="muted">Clean</StatusBadge>;
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Overview · Round 03"
        title="Judge Dashboard"
        description="A consolidated view of competition activity, integrity signals, and items awaiting your review."
        actions={
          <>
            <button className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
              Export Report
            </button>
            <button className="border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background hover:bg-foreground/90">
              Open Review Queue
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4 xl:grid-cols-7">
        <StatCard label="Contestants" value={184} hint="Across 6 categories" />
        <StatCard label="Submissions" value={412} hint="+18 today" />
        <StatCard label="Pending Review" value={37} accent="warning" hint="Awaiting judge" />
        <StatCard label="AI-Flagged" value={9} accent="danger" hint="Integrity review" />
        <StatCard label="Approved" value={246} hint="Cleared by panel" />
        <StatCard label="Locked Accounts" value={4} accent="danger" hint="2nd violation" />
        <StatCard label="Prizes Pending" value={11} accent="warning" hint="8 categories" />
      </div>

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Review Queue
            </p>
            <h2 className="mt-0.5 text-sm font-medium">Submissions awaiting your decision</h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>Sorted: Newest</span>
            <span>·</span>
            <span>{queue.length} of 37</span>
          </div>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-2.5 font-normal">Code</th>
                <th className="px-5 py-2.5 font-normal">Contestant</th>
                <th className="px-5 py-2.5 font-normal">Submission</th>
                <th className="px-5 py-2.5 font-normal">Uploaded</th>
                <th className="px-5 py-2.5 font-normal">AI Integrity</th>
                <th className="px-5 py-2.5 font-normal">Review</th>
                <th className="px-5 py-2.5 font-normal text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {queue.map((r) => (
                <tr key={r.code} className="hover:bg-muted/40">
                  <td className="px-5 py-3 font-mono text-xs">{r.code}</td>
                  <td className="px-5 py-3">{r.name}</td>
                  <td className="px-5 py-3 text-foreground/80">{r.title}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.time}</td>
                  <td className="px-5 py-3">{aiBadge(r.ai)}</td>
                  <td className="px-5 py-3">{reviewBadge(r.review)}</td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      to="/submissions"
                      className="inline-flex items-center gap-1 border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-foreground hover:text-background"
                    >
                      Open <ArrowUpRight className="size-3" strokeWidth={1.5} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
