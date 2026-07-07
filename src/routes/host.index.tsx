import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { HostTopBar } from "@/components/host/HostTopBar";
import { HOST_CONTESTS } from "@/lib/mock-data";

export const Route = createFileRoute("/host/")({
  head: () => ({
    meta: [
      { title: "Host · Contests — AXIS" },
      { name: "description", content: "Open existing competitions or create a new one." },
    ],
  }),
  component: HostHome,
});

function statusBadge(s: string) {
  if (s === "live") return <StatusBadge tone="success">Live</StatusBadge>;
  if (s === "scheduled") return <StatusBadge tone="info">Scheduled</StatusBadge>;
  if (s === "draft") return <StatusBadge tone="muted">Draft</StatusBadge>;
  return <StatusBadge tone="muted">Closed</StatusBadge>;
}

function HostHome() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HostTopBar />
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-6">
        <PageHeader
          eyebrow="Host workspace"
          title="Your contests"
          description="Open an existing contest to manage details, schedule, judges, and prizes — or set up a new one."
          actions={
            <Link
              to="/host/contests/new"
              className="inline-flex items-center gap-2 border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
            >
              <Plus className="size-3.5" strokeWidth={1.5} /> New Contest
            </Link>
          }
        />

        <section className="border border-border bg-card">
          <header className="flex items-center justify-between border-b border-border px-5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Contests · {HOST_CONTESTS.length}
            </p>
          </header>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-2.5 font-normal">Title</th>
                <th className="px-5 py-2.5 font-normal">Category</th>
                <th className="px-5 py-2.5 font-normal">Starts</th>
                <th className="px-5 py-2.5 font-normal">Judges</th>
                <th className="px-5 py-2.5 font-normal">Contestants</th>
                <th className="px-5 py-2.5 font-normal">Status</th>
                <th className="px-5 py-2.5 text-right font-normal">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {HOST_CONTESTS.map((c) => (
                <tr key={c.id} className="hover:bg-muted/40">
                  <td className="px-5 py-3 font-medium">{c.title}</td>
                  <td className="px-5 py-3 text-foreground/80">{c.category}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.startsAt}</td>
                  <td className="px-5 py-3 font-mono text-xs">
                    {c.judgesAccepted}/{c.judgesAssigned} accepted
                  </td>
                  <td className="px-5 py-3 font-mono tabular-nums">{c.contestants}</td>
                  <td className="px-5 py-3">{statusBadge(c.status)}</td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      to="/host/contests/$id"
                      params={{ id: c.id }}
                      className="inline-flex items-center gap-1 border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-foreground hover:text-background"
                    >
                      Manage <ArrowUpRight className="size-3" strokeWidth={1.5} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
