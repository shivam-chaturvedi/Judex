import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { CONTESTANTS } from "@/lib/mock-data";

export const Route = createFileRoute("/_layout/contestants/")({
  head: () => ({
    meta: [
      { title: "Contestants — Judge Console" },
      { name: "description", content: "Choose a contestant to open their full portfolio." },
    ],
  }),
  component: ContestantsList,
});

function ContestantsList() {
  const [q, setQ] = useState("");
  const rows = CONTESTANTS.filter(
    (c) =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.code.toLowerCase().includes(q.toLowerCase()) ||
      c.category.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Directory"
        title="Contestants"
        description="Select a contestant to open their full portfolio, submissions, and shared judge notes."
      />

      <section className="border border-border bg-card">
        <header className="flex items-center justify-between border-b border-border px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            All contestants
          </p>
          <div className="flex items-center gap-2 border border-border bg-background px-2 py-1">
            <Search className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, code, or category"
              className="w-64 bg-transparent font-mono text-xs placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="w-16 px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Contestant</th>
              <th className="px-5 py-2.5 font-normal">Code</th>
              <th className="px-5 py-2.5 font-normal">Category</th>
              <th className="px-5 py-2.5 font-normal">Submissions</th>
              <th className="px-5 py-2.5 text-right font-normal">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((c, i) => (
              <tr key={c.id} className="hover:bg-muted/40">
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </td>
                <td className="px-5 py-3">
                  <Link
                    to="/contestants/$id"
                    params={{ id: c.id }}
                    className="font-medium hover:underline"
                  >
                    {c.name}
                  </Link>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {c.team} · {c.location}
                  </p>
                </td>
                <td className="px-5 py-3 font-mono text-xs">{c.code}</td>
                <td className="px-5 py-3">
                  {c.category === "N/A" ? (
                    <StatusBadge tone="muted">N/A</StatusBadge>
                  ) : (
                    <span className="text-foreground/85">{c.category}</span>
                  )}
                </td>
                <td className="px-5 py-3 font-mono text-xs">{c.submissions}</td>
                <td className="px-5 py-3 text-right">
                  <Link
                    to="/contestants/$id"
                    params={{ id: c.id }}
                    className="inline-flex items-center gap-1 border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-foreground hover:text-background"
                  >
                    Open <ChevronRight className="size-3" strokeWidth={1.5} />
                  </Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center font-mono text-xs text-muted-foreground">
                  No contestants match “{q}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
