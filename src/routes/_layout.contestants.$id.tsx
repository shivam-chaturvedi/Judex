import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink, FileText, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { useAuth } from "@/lib/auth";
import { CONTESTANTS, SUBMISSIONS } from "@/lib/mock-data";

export const Route = createFileRoute("/_layout/contestants/$id")({
  head: () => ({
    meta: [
      { title: "Contestant Portfolio — Judge Console" },
      { name: "description", content: "Detailed contestant portfolio with submissions and shared judge notes." },
    ],
  }),
  component: ContestantDetail,
});

const initialNotes = [
  { author: "Dr. Helena Voss",     role: "Lead Judge", date: "26 Mar", text: "Strong panel presence. Recommend shortlist for Champion." },
  { author: "Prof. Adrian Larsen", role: "Panel A",    date: "22 Mar", text: "Methodology peer-reviewable as-is. Note for Best Research consideration." },
  { author: "Dr. Ife Adeyemi",     role: "Panel A",    date: "20 Mar", text: "Empirical claims hold. Reproducible across two simulators." },
];

function ContestantDetail() {
  const { id } = Route.useParams();
  const contestant = CONTESTANTS.find((c) => c.id === id) ?? CONTESTANTS[0];
  const submissions = SUBMISSIONS.filter((s) => s.contestantId === contestant.id);
  const { user } = useAuth();
  const [notes, setNotes] = useState(initialNotes);
  const [draft, setDraft] = useState("");
  const [openSub, setOpenSub] = useState<string | null>(null);

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    setNotes((n) => [
      { author: user?.name ?? "You", role: "Judge", date: "Today", text },
      ...n,
    ]);
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <Link
        to="/contestants"
        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3" strokeWidth={1.5} /> Back to contestants
      </Link>

      <PageHeader
        eyebrow={`Portfolio · ${contestant.code}`}
        title={contestant.name}
        description={`${contestant.team} · ${contestant.category === "N/A" ? "Category N/A" : contestant.category} · National Innovation Challenge 2026`}
        actions={
          <button className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
            Export Portfolio
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Submissions
              </p>
              <StatusBadge tone="info">{submissions.length} files</StatusBadge>
            </header>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-2.5 font-normal">Code</th>
                  <th className="px-5 py-2.5 font-normal">Document</th>
                  <th className="px-5 py-2.5 font-normal">Round</th>
                  <th className="px-5 py-2.5 font-normal">Status</th>
                  <th className="px-5 py-2.5 text-right font-normal">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {submissions.map((r) => (
                  <tr key={r.id} className="hover:bg-muted/40">
                    <td className="px-5 py-2.5 font-mono text-xs">{r.id}</td>
                    <td className="px-5 py-2.5 font-mono text-xs">{r.document}</td>
                    <td className="px-5 py-2.5 font-mono text-xs">{r.round}</td>
                    <td className="px-5 py-2.5">
                      {r.status === "Approved" ? (
                        <StatusBadge tone="success">Approved</StatusBadge>
                      ) : r.status === "Pending" ? (
                        <StatusBadge tone="warning">Pending</StatusBadge>
                      ) : (
                        <StatusBadge tone="info">Under Review</StatusBadge>
                      )}
                    </td>
                    <td className="px-5 py-2.5 text-right">
                      <button
                        onClick={() => setOpenSub(r.document)}
                        className="inline-flex items-center gap-1 border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-foreground hover:text-background"
                      >
                        Open <ExternalLink className="size-3" strokeWidth={1.5} />
                      </button>
                    </td>
                  </tr>
                ))}
                {submissions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-6 text-center font-mono text-xs text-muted-foreground">
                      No submissions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {openSub && (
              <div className="border-t border-border bg-muted/30 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <FileText className="size-4" strokeWidth={1.5} />
                    {openSub}
                  </div>
                  <button
                    onClick={() => setOpenSub(null)}
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
                  >
                    Close preview
                  </button>
                </div>
                <div className="mt-3 grid h-48 place-items-center border border-dashed border-border bg-card font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Submission preview · {openSub}
                </div>
              </div>
            )}
          </section>

          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Judge Notes · Shared with the panel
              </p>
              <StatusBadge tone="info">{notes.length} entries</StatusBadge>
            </header>

            <div className="border-b border-border p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Add a note about this contestant
              </p>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="mt-2 h-24 w-full resize-none border border-border bg-background p-3 font-mono text-xs focus:border-foreground focus:outline-none"
                placeholder="Observation, deliberation point, integrity concern…"
              />
              <div className="mt-2 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Visible to all panel judges
                </p>
                <button
                  onClick={submit}
                  className="border border-foreground bg-foreground px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-background"
                >
                  Submit Note
                </button>
              </div>
            </div>

            <ul className="divide-y divide-border">
              {notes.map((n, i) => (
                <li key={i} className="px-5 py-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{n.author}</p>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {n.role} · {n.date}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/85">{n.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Identity
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="size-12 border border-border bg-muted" />
              <div>
                <p className="text-sm font-medium">{contestant.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {contestant.code} · {contestant.location}
                </p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Field k="Category" v={contestant.category} />
              <Field k="Team" v={contestant.team} />
              <Field k="Submissions" v={String(contestant.submissions)} />
              <Field k="Round" v="03 of 04" />
            </dl>
          </section>

          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                AI Summary
              </p>
              <StatusBadge tone="info">Support</StatusBadge>
            </header>
            <div className="space-y-2 p-5 text-sm leading-relaxed text-foreground/85">
              <p>
                Consistent participation across rounds with a clear improvement trajectory.
                Methodological clarity has increased each submission.
              </p>
              <p>
                Collaborative authorship signal is high. Original framing and conclusions
                appear individually authored.
              </p>
              <p className="border-t border-border pt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Ask the AI assistant for a deeper analysis of this contestant. Scoring suggestions are not generated until the host ends the contest.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</dt>
      <dd className="mt-0.5">{v}</dd>
    </div>
  );
}
