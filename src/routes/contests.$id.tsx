import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { JUDGE_CONTESTS } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/contests/$id")({
  component: ContestEntry,
});

function ContestEntry() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const contest = JUDGE_CONTESTS.find((c) => c.id === id);

  if (!contest) return <Navigate to="/contests" />;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        to="/contests"
        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3" strokeWidth={1.5} /> All assigned contests
      </Link>

      <PageHeader
        eyebrow={`Contest · ${contest.id.toUpperCase()}`}
        title={contest.title}
        description={`${contest.category} · Starts ${contest.startsAt}`}
        actions={
          contest.status === "live" ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
            >
              Enter Console <ArrowUpRight className="size-3" strokeWidth={1.5} />
            </Link>
          ) : (
            <Link
              to="/contests/$id/waiting"
              params={{ id: contest.id }}
              className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
            >
              <Lock className="size-3" strokeWidth={1.5} /> Awaiting host start
            </Link>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-border bg-card">
            <header className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Contest details · read-only
              </p>
              <StatusBadge tone="muted">Set by host</StatusBadge>
            </header>
            <dl className="divide-y divide-border text-sm">
              {[
                ["Title", contest.title],
                ["Category", contest.category],
                ["Format", "Individual & team submissions"],
                ["Schedule", `Starts ${contest.startsAt}`],
                ["Rules", "Original work only · Two rounds maximum · Late entries rejected"],
                ["Contestants", String(contest.contestants)],
                ["Panel", `${contest.judgesAccepted} of ${contest.judgesAssigned} judges accepted`],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[180px_1fr] gap-4 px-5 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="text-foreground/85">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-border bg-muted/40 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <Lock className="-mt-0.5 mr-1 inline size-3" strokeWidth={1.5} />
              Judges cannot edit competition details. Contact the host for changes.
            </p>
          </section>
        </div>

        <section className="border border-border bg-card">
          <header className="border-b border-border px-5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Your details
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Editable — visible to other judges and the host.
            </p>
          </header>
          <form className="space-y-3 p-5">
            <Field label="Display name">
              <input
                defaultValue={user?.name}
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <Field label="Email">
              <input
                defaultValue={user?.email}
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <Field label="Affiliation">
              <input
                defaultValue={user?.organisation}
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <Field label="Short bio">
              <textarea
                rows={3}
                defaultValue="Senior researcher with 12 years' experience in urban systems."
                className="w-full resize-none border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <button
              type="button"
              className="w-full border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
            >
              Save changes
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
