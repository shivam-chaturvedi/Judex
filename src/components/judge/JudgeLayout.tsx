import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  FileText,
  Flag,
  Users,
  Gauge,
  Award,
  ListChecks,
  Search,
  Bell,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";
import { useAuth } from "@/lib/auth";
import { AIAssistantBubble } from "./AIAssistantBubble";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid, exact: true },
  { to: "/submissions", label: "Submissions", icon: FileText, exact: false },
  { to: "/flagged", label: "Flagged by AI", icon: Flag, exact: false },
  { to: "/contestants", label: "Contestants", icon: Users, exact: false },
  { to: "/scoring", label: "Final Marking", icon: Gauge, exact: false },
  { to: "/prizes", label: "Prize Assignment", icon: Award, exact: false },
  { to: "/checklist", label: "Checklist", icon: ListChecks, exact: false },
] as const;

const notifications = [
  { tone: "info" as const, label: "New submission", text: "T. Adesanya — “Adaptive Grid Models”", time: "12:42" },
  { tone: "warning" as const, label: "AI flag detected", text: "Submission #A-2204 flagged for similarity", time: "12:31" },
  { tone: "danger" as const, label: "Uploads locked", text: "M. Okafor — second violation triggered", time: "12:08" },
  { tone: "info" as const, label: "Unlock requested", text: "R. Tanaka requested upload re-enable", time: "11:54" },
  { tone: "muted" as const, label: "Judge note added", text: "Panel B — interim deliberation note", time: "11:30" },
];

export function JudgeLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [openNotif, setOpenNotif] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setOpenNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setOpenProfile(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="border-b border-sidebar-border px-5 py-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Platform
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight">AXIS / Judge Console</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Workspace
          </p>
          <ul className="space-y-px">
            {nav.map((item) => {
              const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 border-l-2 px-3 py-2 text-sm transition-colors",
                      active
                        ? "border-foreground bg-sidebar-accent text-sidebar-accent-foreground"
                        : "border-transparent text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.5} />
                    <span className="flex-1">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-sidebar-border px-5 py-4">
          <Link
            to="/contests"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3" strokeWidth={1.5} /> All assigned contests
          </Link>
          <p className="mt-2 font-mono text-xs">JDG-204 · v3.12.0</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="relative flex h-14 items-center gap-4 border-b border-border bg-background px-6">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium tracking-tight">National Innovation Challenge 2026</p>
            <StatusBadge tone="success">Active</StatusBadge>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:inline">
              Round 03 · Deliberation
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-border bg-card px-3 py-1.5 md:flex">
              <Search className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
              <input
                placeholder="Search contestants, submissions, codes…"
                className="w-72 bg-transparent font-mono text-xs placeholder:text-muted-foreground focus:outline-none"
              />
              <span className="font-mono text-[10px] text-muted-foreground">⌘K</span>
            </div>

            <div ref={notifRef} className="relative">
              <button
                onClick={() => { setOpenNotif((v) => !v); setOpenProfile(false); }}
                className="relative border border-border bg-card p-1.5 hover:bg-accent"
                aria-label="Notifications"
              >
                <Bell className="size-4" strokeWidth={1.5} />
                <span className="absolute -right-1 -top-1 size-2 bg-[color:var(--warning)]" />
              </button>
              {openNotif && (
                <div className="absolute right-0 top-full z-30 mt-2 w-80 border border-border bg-card shadow-lg">
                  <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Activity
                    </p>
                    <span className="font-mono text-[10px] text-muted-foreground">Live</span>
                  </div>
                  <ul className="max-h-96 divide-y divide-border overflow-y-auto">
                    {notifications.map((n, i) => (
                      <li key={i} className="px-4 py-3 hover:bg-muted/60">
                        <div className="flex items-center justify-between">
                          <StatusBadge tone={n.tone}>{n.label}</StatusBadge>
                          <span className="font-mono text-[10px] text-muted-foreground">{n.time}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">{n.text}</p>
                        <button className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground">
                          Open <ChevronRight className="size-3" strokeWidth={1.5} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div ref={profileRef} className="relative">
              <button
                onClick={() => { setOpenProfile((v) => !v); setOpenNotif(false); }}
                className="flex items-center gap-2 border-l border-border pl-3 pr-1"
              >
                <div className="size-7 border border-border bg-muted" />
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-medium leading-tight">{user?.name ?? "Judge"}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {user?.role === "host" ? "Host" : "Lead Judge"}
                  </p>
                </div>
                <ChevronDown className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
              </button>
              {openProfile && (
                <div className="absolute right-0 top-full z-30 mt-2 w-72 border border-border bg-card shadow-lg">
                  <div className="border-b border-border px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Profile
                    </p>
                    <p className="mt-1 text-sm font-medium">{user?.name}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{user?.email}</p>
                  </div>
                  <dl className="divide-y divide-border text-xs">
                    <Row k="Organisation" v={user?.organisation ?? "—"} />
                    <Row k="Role" v={user?.role === "host" ? "Host" : "Judge"} />
                    <Row k="Session" v="JDG-204" />
                    <Row k="Last sign-in" v="28 Mar · 09:14" />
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
          </div>
        </header>

        <main className="min-w-0 flex-1 overflow-x-hidden bg-background px-6 py-6">
          <Outlet />
        </main>
      </div>

      <AIAssistantBubble />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</dt>
      <dd className="text-foreground/85">{v}</dd>
    </div>
  );
}
