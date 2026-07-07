import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { JOINED_CONTESTANTS } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/$id/contestants")({
  head: () => ({ meta: [{ title: "Contestants — AXIS Host" }] }),
  component: Contestants,
});

function Contestants() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Active" | "Withdrawn" | "Disqualified">("All");

  const rows = JOINED_CONTESTANTS.filter((c) => {
    const matchesQuery = !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || c.status === filter;
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        eyebrow="Contestants"
        title="Joined participants"
        description="Students who have opened the contest link and verified against the roster."
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2 border border-border bg-card px-3 py-2">
          <Search className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email…"
            className="w-full bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <div className="flex border border-border bg-card font-mono text-[10px] uppercase tracking-wider">
          {(["All", "Active", "Withdrawn", "Disqualified"] as const).map((f) => (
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
            Showing · {rows.length} of {JOINED_CONTESTANTS.length}
          </p>
        </header>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-2.5 font-normal">#</th>
              <th className="px-5 py-2.5 font-normal">Name</th>
              <th className="px-5 py-2.5 font-normal">Email</th>
              <th className="px-5 py-2.5 font-normal">Institution</th>
              <th className="px-5 py-2.5 font-normal">Joined</th>
              <th className="px-5 py-2.5 text-right font-normal">Submissions</th>
              <th className="px-5 py-2.5 font-normal">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((c, i) => (
              <tr key={c.id} className="hover:bg-muted/40">
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">
                  {(i + 1).toString().padStart(2, "0")}
                </td>
                <td className="px-5 py-2.5 font-medium">{c.name}</td>
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground/80">{c.email}</td>
                <td className="px-5 py-2.5 text-foreground/80">{c.institution}</td>
                <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">{c.joinedAt}</td>
                <td className="px-5 py-2.5 text-right font-mono tabular-nums">{c.submissions}</td>
                <td className="px-5 py-2.5">
                  {c.status === "Active" && <StatusBadge tone="success">Active</StatusBadge>}
                  {c.status === "Withdrawn" && <StatusBadge tone="muted">Withdrawn</StatusBadge>}
                  {c.status === "Disqualified" && <StatusBadge tone="danger">Disqualified</StatusBadge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
