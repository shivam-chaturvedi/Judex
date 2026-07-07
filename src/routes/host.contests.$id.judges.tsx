import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { ASSIGNED_JUDGES } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/judges")({
  head: () => ({ meta: [{ title: "Judges — AXIS Host" }] }),
  component: Judges,
});

function Judges() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader
        eyebrow="Judges"
        title="Assigned panel"
        description="Judges are invited during contest creation. Their status updates here as they accept or decline."
      />
      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Assigned judges · {ASSIGNED_JUDGES.length}
          </p>
          <StatusBadge tone="info">Read-only</StatusBadge>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Name</th>
              <th className="px-5 py-2.5 font-normal">Email</th>
              <th className="px-5 py-2.5 font-normal">Panel</th>
              <th className="px-5 py-2.5 font-normal">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ASSIGNED_JUDGES.map((j, i) => (
              <tr key={j.email} className="hover:bg-muted/40">
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </td>
                <td className="px-5 py-2.5">{j.name}</td>
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground/80">{j.email}</td>
                <td className="px-5 py-2.5 font-mono text-xs">{j.role}</td>
                <td className="px-5 py-2.5">
                  {j.status === "accepted" && <StatusBadge tone="success">Accepted</StatusBadge>}
                  {j.status === "pending" && <StatusBadge tone="warning">Pending</StatusBadge>}
                  {j.status === "declined" && <StatusBadge tone="danger">Declined</StatusBadge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
