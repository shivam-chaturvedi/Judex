import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink, CheckCircle2, Search } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { SUBMISSIONS } from "@/lib/mock-data";

export const Route = createFileRoute("/_layout/submissions/")({
  head: () => ({
    meta: [
      { title: "Submissions — Judge Console" },
      { name: "description", content: "Choose a submission to review in detail." },
    ],
  }),
  component: SubmissionsList,
});

function SubmissionsList() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(SUBMISSIONS);

  const filtered = rows.filter(
    (r) =>
      r.student.toLowerCase().includes(q.toLowerCase()) ||
      r.document.toLowerCase().includes(q.toLowerCase()) ||
      r.id.toLowerCase().includes(q.toLowerCase()),
  );

  const approve = (id: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: "Approved" } : r)));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Queue"
        title="Submissions"
        description="Select a submission to review in detail, or approve directly from the list."
      />

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            All submissions · {filtered.length}
          </p>
          <div className="flex items-center gap-2 border border-border bg-background px-2 py-1">
            <Search className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search student, document, code"
              className="w-64 bg-transparent font-mono text-xs placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="w-16 px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Student</th>
              <th className="px-5 py-2.5 font-normal">Document</th>
              <th className="px-5 py-2.5 font-normal">Category</th>
              <th className="px-5 py-2.5 font-normal">Status</th>
              <th className="px-5 py-2.5 text-right font-normal">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((r, i) => (
              <tr key={r.id} className="hover:bg-muted/40">
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </td>
                <td className="px-5 py-3">
                  <Link
                    to="/submissions/$id"
                    params={{ id: r.id }}
                    className="font-medium hover:underline"
                  >
                    {r.student}
                  </Link>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {r.id} · Round {r.round}
                  </p>
                </td>
                <td className="px-5 py-3 font-mono text-xs">{r.document}</td>
                <td className="px-5 py-3">
                  {r.category === "N/A" ? (
                    <StatusBadge tone="muted">N/A</StatusBadge>
                  ) : (
                    <span className="text-foreground/85">{r.category}</span>
                  )}
                </td>
                <td className="px-5 py-3">
                  {r.status === "Approved" ? (
                    <StatusBadge tone="success">Approved</StatusBadge>
                  ) : r.status === "Pending" ? (
                    <StatusBadge tone="warning">Pending</StatusBadge>
                  ) : (
                    <StatusBadge tone="info">Under Review</StatusBadge>
                  )}
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => navigate({ to: "/submissions/$id", params: { id: r.id } })}
                      className="inline-flex items-center gap-1 border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
                    >
                      <ExternalLink className="size-3" strokeWidth={1.5} /> View
                    </button>
                    <button
                      onClick={() => approve(r.id)}
                      disabled={r.status === "Approved"}
                      className="inline-flex items-center gap-1 border border-foreground bg-foreground px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-background disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground"
                    >
                      <CheckCircle2 className="size-3" strokeWidth={1.5} />
                      {r.status === "Approved" ? "Approved" : "Approve"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center font-mono text-xs text-muted-foreground">
                  No submissions match “{q}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
