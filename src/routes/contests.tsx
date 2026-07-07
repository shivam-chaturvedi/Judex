import { createFileRoute, Link, Navigate, Outlet, useNavigate } from "@tanstack/react-router";
import { ChevronDown, LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/contests")({
  component: JudgeShell,
});

function JudgeShell() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!user) return <Navigate to="/login" />;
  if (user.role === "host") return <Navigate to="/host" />;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex h-14 items-center gap-6 border-b border-border bg-background px-6">
        <Link to="/contests" className="flex items-baseline gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            AXIS
          </p>
          <p className="text-sm font-semibold tracking-tight">Judge Workspace</p>
        </Link>

        <div ref={ref} className="relative ml-auto">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 border-l border-border pl-3 pr-1"
          >
            <div className="size-7 border border-border bg-muted" />
            <div className="hidden text-left sm:block">
              <p className="text-xs font-medium leading-tight">{user.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Judge
              </p>
            </div>
            <ChevronDown className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
          </button>
          {open && (
            <div className="absolute right-0 top-full z-30 mt-2 w-72 border border-border bg-card shadow-lg">
              <div className="border-b border-border px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Profile
                </p>
                <p className="mt-1 text-sm font-medium">{user.name}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{user.email}</p>
              </div>
              <dl className="divide-y divide-border text-xs">
                {[
                  ["Organisation", user.organisation ?? "—"],
                  ["Role", "Judge"],
                  ["Session", "JDG-204"],
                  ["Last sign-in", "28 Mar · 09:14"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-4 py-2">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid grid-cols-2 gap-px border-t border-border bg-border">
                <button className="bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted">
                  Edit details
                </button>
                <button
                  onClick={() => { signOut(); navigate({ to: "/login" }); }}
                  className="flex items-center justify-center gap-1.5 bg-card px-3 py-2 font-mono text-[10px] uppercase tracking-wider hover:bg-muted"
                >
                  <LogOut className="size-3" strokeWidth={1.5} /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
      <main className="flex-1 px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
}
