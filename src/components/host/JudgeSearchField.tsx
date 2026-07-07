import { useState } from "react";
import { Search, X, Plus } from "lucide-react";
import { REGISTERED_JUDGES } from "@/lib/mock-data";

interface Picked {
  name: string;
  email: string;
  role: string;
}

export function JudgeSearchField() {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<Picked[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");

  const matches = query.trim()
    ? REGISTERED_JUDGES.filter(
        (j) =>
          !picked.find((p) => p.email === j.email) &&
          (j.name.toLowerCase().includes(query.toLowerCase()) ||
            j.email.toLowerCase().includes(query.toLowerCase())),
      ).slice(0, 6)
    : [];

  const add = (j: { name: string; email: string }) => {
    setPicked((p) => [...p, { name: j.name, email: j.email, role: "Panel" }]);
    setQuery("");
  };

  const invite = () => {
    const e = inviteEmail.trim();
    if (!e) return;
    setPicked((p) => [...p, { name: e.split("@")[0], email: e, role: "Panel" }]);
    setInviteEmail("");
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Search registered judges
        </p>
        <div className="relative">
          <div className="flex items-center gap-2 border border-border bg-background px-3 py-2">
            <Search className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a name or email…"
              className="w-full bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          {matches.length > 0 && (
            <ul className="absolute z-20 mt-1 w-full divide-y divide-border border border-border bg-card shadow-lg">
              {matches.map((m) => (
                <li key={m.email}>
                  <button
                    type="button"
                    onClick={() => add(m)}
                    className="flex w-full flex-col items-start gap-0.5 px-3 py-2 text-left hover:bg-muted/60"
                  >
                    <span className="text-sm">{m.name}</span>
                    <span className="font-mono text-[11px] text-muted-foreground/80">
                      {m.email} · {m.affiliation}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div>
        <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Invite by email
        </p>
        <div className="flex gap-2">
          <input
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="judge@institution.org"
            className="flex-1 border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={invite}
            className="inline-flex items-center gap-1 border border-foreground bg-foreground px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-background"
          >
            <Plus className="size-3" strokeWidth={1.5} /> Invite
          </button>
        </div>
      </div>

      {picked.length > 0 && (
        <div className="border border-border bg-background">
          <header className="border-b border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Selected · {picked.length}
          </header>
          <ul className="divide-y divide-border">
            {picked.map((p) => (
              <li key={p.email} className="flex items-center gap-3 px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{p.name}</p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground/80">{p.email}</p>
                </div>
                <select
                  value={p.role}
                  onChange={(e) =>
                    setPicked((arr) =>
                      arr.map((x) => (x.email === p.email ? { ...x, role: e.target.value } : x)),
                    )
                  }
                  className="border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-wider focus:border-foreground focus:outline-none"
                >
                  {["Lead Judge", "Panel A", "Panel B", "Panel C", "Panel"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setPicked((arr) => arr.filter((x) => x.email !== p.email))}
                  className="border border-border p-1.5 hover:bg-muted"
                  aria-label="Remove"
                >
                  <X className="size-3.5" strokeWidth={1.5} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
