import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Plus, Sparkles, X } from "lucide-react";
import { PageHeader } from "@/components/judge/PageHeader";
import { HostTopBar } from "@/components/host/HostTopBar";
import { PdfUploadField } from "@/components/host/PdfUploadField";
import { JudgeSearchField } from "@/components/host/JudgeSearchField";
import { MOCK_CRITERIA_EXTRACTED, MOCK_AWARDS_SUGGESTED } from "@/lib/mock-data";

export const Route = createFileRoute("/host/contests/new")({
  head: () => ({
    meta: [
      { title: "New Contest — AXIS Host" },
      { name: "description", content: "Create a new competition with rules, criteria, judges, and roster." },
    ],
  }),
  component: NewContest,
});

function NewContest() {
  const navigate = useNavigate();
  const [criteria, setCriteria] = useState(MOCK_CRITERIA_EXTRACTED);
  const [awards, setAwards] = useState<string[]>(MOCK_AWARDS_SUGGESTED.slice(0, 4));
  const [awardInput, setAwardInput] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HostTopBar subtitle="New Contest" />
      <div className="mx-auto max-w-4xl space-y-6 px-6 py-6">
        <Link
          to="/host"
          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3" strokeWidth={1.5} /> Back to contests
        </Link>

        <PageHeader
          eyebrow="New competition"
          title="Create a new contest"
          description="Configure foundations, upload rules and criteria, invite judges, and lock in the participant roster. Once the contest goes live, these details become read-only."
        />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/host/contests/$id", params: { id: "new-contest" } });
          }}
          className="space-y-6"
        >
          <Section number="01" title="Foundations">
            <Field label="Contest title">
              <input
                required
                placeholder="National Innovation Challenge 2026"
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Category">
                <input
                  placeholder="Research · Innovation"
                  className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
                />
              </Field>
              <Field label="Format">
                <Select options={["Individual", "Team", "Hybrid"]} />
              </Field>
            </div>
            <Field label="Short description">
              <textarea
                rows={3}
                placeholder="A national-level competition recognising original research and innovation by undergraduate teams."
                className="w-full resize-none border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Starts">
                <input
                  type="datetime-local"
                  className="w-full border border-border bg-background px-3 py-2 font-mono text-sm focus:border-foreground focus:outline-none"
                />
              </Field>
              <Field label="Ends">
                <input
                  type="datetime-local"
                  className="w-full border border-border bg-background px-3 py-2 font-mono text-sm focus:border-foreground focus:outline-none"
                />
              </Field>
            </div>
          </Section>

          <Section number="02" title="Rules document">
            <PdfUploadField
              label="Rules PDF"
              helper="Single PDF, up to 20 MB"
              aiNote="AI organises the rules and surfaces them to the judge assistant during deliberation."
            />
          </Section>

          <Section number="03" title="Judging criteria">
            <PdfUploadField
              label="Criteria PDF"
              aiNote="AI breaks the PDF into weighted criteria below. Edit weights and labels before saving."
            />
            <div className="border border-border bg-background">
              <header className="flex items-center justify-between border-b border-border px-3 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  AI-extracted criteria
                </p>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {criteria.length} criteria · {criteria.reduce((s, c) => s + c.weight, 0)}%
                </span>
              </header>
              <ul className="divide-y divide-border">
                {criteria.map((c, i) => (
                  <li key={c.key} className="grid grid-cols-[40px_1fr_80px_auto] items-center gap-3 px-3 py-2.5">
                    <span className="font-mono text-xs text-muted-foreground">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <input
                        defaultValue={c.label}
                        className="w-full bg-transparent text-sm focus:outline-none"
                      />
                      <p className="truncate text-xs text-muted-foreground">{c.summary}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        defaultValue={c.weight}
                        className="w-14 border border-border bg-background px-2 py-1 text-right font-mono text-xs focus:border-foreground focus:outline-none"
                      />
                      <span className="font-mono text-[10px] text-muted-foreground">%</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCriteria((arr) => arr.filter((x) => x.key !== c.key))}
                      className="border border-border p-1.5 hover:bg-muted"
                    >
                      <X className="size-3.5" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section number="04" title="Award categories">
            <PdfUploadField
              label="Awards PDF (optional)"
              aiNote="AI suggests award categories. Each becomes a dropdown option judges can assign on the final marking sheet."
            />
            <div>
              <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <Sparkles className="size-3" strokeWidth={1.5} /> AI-suggested awards
              </p>
              <div className="flex flex-wrap gap-2">
                {MOCK_AWARDS_SUGGESTED.filter((a) => !awards.includes(a)).map((a) => (
                  <button
                    type="button"
                    key={a}
                    onClick={() => setAwards((p) => [...p, a])}
                    className="inline-flex items-center gap-1 border border-dashed border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:bg-muted"
                  >
                    <Plus className="size-3" strokeWidth={1.5} /> {a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Selected awards · {awards.length}
              </p>
              <div className="flex flex-wrap gap-2">
                {awards.map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-background"
                  >
                    {a}
                    <button
                      type="button"
                      onClick={() => setAwards((arr) => arr.filter((x) => x !== a))}
                      aria-label={`Remove ${a}`}
                    >
                      <X className="size-3" strokeWidth={1.5} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={awardInput}
                  onChange={(e) => setAwardInput(e.target.value)}
                  placeholder="Add a custom award…"
                  className="flex-1 border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    const v = awardInput.trim();
                    if (v && !awards.includes(v)) setAwards((p) => [...p, v]);
                    setAwardInput("");
                  }}
                  className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
                >
                  Add
                </button>
              </div>
            </div>
          </Section>

          <Section number="05" title="Invite judges">
            <p className="text-xs text-muted-foreground">
              Judges already on AXIS appear in the search results below. For anyone not yet registered, send a direct email invite.
            </p>
            <JudgeSearchField />
          </Section>

          <Section number="06" title="Contestant roster">
            <PdfUploadField
              label="Participants PDF"
              aiNote="AI parses the list and locks contest access. Only listed names can open the contest link."
            />
            <div className="border border-border bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
              Contestants opening the contest link will be matched against this roster. Anyone not on the list is blocked at entry.
            </div>
          </Section>

          <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
            <Link
              to="/host"
              className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
            >
              Create contest
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-border bg-card">
      <header className="flex items-baseline gap-3 border-b border-border px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Step {number}
        </span>
        <h2 className="text-sm font-medium tracking-tight">{title}</h2>
      </header>
      <div className="space-y-4 p-5">{children}</div>
    </section>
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

function Select({ options }: { options: string[] }) {
  return (
    <select className="w-full border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none">
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}
