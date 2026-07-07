import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Paperclip, FileText, Lock, Unlock, MessageSquarePlus, CheckCircle2, Flag, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { IntegrityBar } from "@/components/judge/IntegrityBar";
import { SUBMISSIONS } from "@/lib/mock-data";

export const Route = createFileRoute("/_layout/submissions/$id")({
  head: () => ({
    meta: [
      { title: "Submission Review — Judge Console" },
      { name: "description", content: "Review an individual submission, AI integrity report, and judge decisions." },
    ],
  }),
  component: SubmissionDetail,
});

const files = [
  { name: "main_paper.pdf", size: "2.4 MB" },
  { name: "appendix_data.csv", size: "812 KB" },
  { name: "demo_video.mp4", size: "48.1 MB" },
  { name: "source_code.zip", size: "1.1 MB" },
];

function SubmissionDetail() {
  const { id } = Route.useParams();
  const sub = SUBMISSIONS.find((s) => s.id === id) ?? SUBMISSIONS[0];

  return (
    <div className="space-y-6">
      <Link
        to="/submissions"
        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3" strokeWidth={1.5} /> Back to submissions
      </Link>

      <PageHeader
        eyebrow={`Submission · ${sub.id}`}
        title={sub.document}
        description={`Submitted by ${sub.student} · Category: ${sub.category === "N/A" ? "N/A" : sub.category}`}
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
              <MessageSquarePlus className="size-3" strokeWidth={1.5} /> Add Note
            </button>
            <button className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background hover:bg-foreground/90">
              <CheckCircle2 className="size-3" strokeWidth={1.5} /> Approve
            </button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Submission Detail
              </p>
              <span className="font-mono text-[10px] text-muted-foreground">12:31 · 28 Mar 2026</span>
            </header>
            <div className="space-y-5 p-5">
              <div className="grid grid-cols-2 gap-5 text-sm">
                <Detail k="Contestant" v={sub.student} />
                <Detail k="Role" v="Lead Author · Solo Entry" />
                <Detail k="Category" v={sub.category === "N/A" ? "N/A" : sub.category} />
                <Detail k="Round" v={`${sub.round} · Deliberation`} />
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Activity Description</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
                  The submission documents the contestant's work for this round, including
                  the supporting materials and any datasets used in producing the result.
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Attached Files</p>
                <ul className="mt-2 divide-y divide-border border border-border">
                  {files.map((f) => (
                    <li key={f.name} className="flex items-center justify-between px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Paperclip className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
                        <span className="font-mono text-xs">{f.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-muted-foreground">{f.size}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                AI Generated Summary
              </p>
              <StatusBadge tone="info">Support tool</StatusBadge>
            </header>
            <div className="p-5 text-sm leading-relaxed text-foreground/85">
              <p>
                A descriptive overview of the submission's methodology, claims, and
                reproducibility — provided for orientation only. The AI does not propose
                a score at this stage; scoring suggestions only appear during the final
                marking stage after the host has ended the contest.
              </p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-foreground/80">
                <li>Strongest idea: clearly stated in the abstract.</li>
                <li>Notable risk: see integrity report on the right.</li>
                <li>Suggested judge focus: empirical generalisation across cases.</li>
              </ul>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                AI Integrity Report
              </p>
              <StatusBadge tone={sub.integrity === "Flagged" ? "warning" : "success"}>
                {sub.integrity}
              </StatusBadge>
            </header>
            <div className="space-y-4 p-5">
              <IntegrityBar label="AI-likeness" value={42} />
              <IntegrityBar label="Plagiarism overlap" value={sub.integrity === "Flagged" ? 28 : 6} warn={sub.integrity === "Flagged"} />
              <IntegrityBar label="Source similarity" value={sub.integrity === "Flagged" ? 31 : 9} warn={sub.integrity === "Flagged"} />
              <IntegrityBar label="Originality estimate" value={71} />
              <div className="border-t border-border pt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Last scan · 12:32 · model v4.2
              </div>
            </div>
          </section>

          <section className="border border-border bg-card">
            <header className="border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Judge Decision
              </p>
            </header>
            <div className="grid grid-cols-2 gap-px bg-border">
              {[
                { label: "Approve", icon: CheckCircle2, tone: "primary" },
                { label: "Flag", icon: Flag, tone: "warn" },
                { label: "Request Revision", icon: RefreshCw, tone: "default" },
                { label: "Add Note", icon: MessageSquarePlus, tone: "default" },
                { label: "Lock Uploads", icon: Lock, tone: "danger" },
                { label: "Unlock Uploads", icon: Unlock, tone: "default" },
              ].map((b) => (
                <button
                  key={b.label}
                  className={
                    "flex items-center gap-2 bg-card px-3 py-3 font-mono text-[10px] uppercase tracking-wider hover:bg-muted " +
                    (b.tone === "primary"
                      ? "text-foreground"
                      : b.tone === "danger"
                        ? "text-destructive"
                        : b.tone === "warn"
                          ? "text-[color:var(--warning)]"
                          : "text-foreground/80")
                  }
                >
                  <b.icon className="size-3.5" strokeWidth={1.5} />
                  {b.label}
                </button>
              ))}
            </div>
          </section>

          <section className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Judge Note
            </p>
            <textarea
              className="mt-2 h-28 w-full resize-none border border-border bg-background p-3 font-mono text-xs focus:outline-none"
              placeholder="Record observations, concerns, or deliberation points…"
            />
            <button className="mt-2 w-full border border-foreground bg-foreground py-2 font-mono text-[10px] uppercase tracking-wider text-background hover:bg-foreground/90">
              Save Note
            </button>
          </section>

          <div className="border border-border bg-card p-4 text-xs text-muted-foreground">
            <FileText className="mb-2 size-4" strokeWidth={1.5} />
            All judge actions are logged with a timestamp and visible to the panel.
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
      <p className="mt-1">{v}</p>
    </div>
  );
}
