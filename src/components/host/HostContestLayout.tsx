import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  Users,
  UserCheck,
  CalendarClock,
  Flag,
  Award,
  BookOpen,
  ArrowLeft,
  Bell,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/judge/StatusBadge";
import { HostTopBar } from "./HostTopBar";
import { HOST_CONTESTS, useContestEnded } from "@/lib/mock-data";

const items = [
  { slug: "",            label: "Overview",        icon: LayoutGrid },
  { slug: "contestants", label: "Contestants",     icon: Users },
  { slug: "judges",      label: "Judges",          icon: UserCheck },
  { slug: "schedule",    label: "Schedule",        icon: CalendarClock },
  { slug: "flagged",     label: "Flagged",         icon: Flag },
  { slug: "prizes",      label: "Prizes",          icon: Award },
  { slug: "rules",       label: "Rules & Criteria",icon: BookOpen },
] as const;

const notifications = [
  { tone: "warning" as const, label: "AI flag",      text: "SUB-2203 flagged at 92% likelihood", time: "12:31" },
  { tone: "info" as const,    label: "Judge added",  text: "Dr. Amara Okonkwo accepted invite",  time: "11:54" },
  { tone: "danger" as const,  label: "Withdrawal",   text: "H. Kovač withdrew from the contest", time: "10:20" },
];

export function HostContestLayout({ contestId }: { contestId: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const contest = HOST_CONTESTS.find((c) => c.id === contestId) ?? HOST_CONTESTS[0];
  const [ended] = useContestEnded();
  const [openNotif, setOpenNotif] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setOpenNotif(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const base = `/host/contests/${contest.id}`;
  const status = ended ? "closed" : contest.status;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <HostTopBar subtitle={`Contest · ${contest.id.toUpperCase()}`} />
      <div className="flex min-w-0 flex-1">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
          <div className="border-b border-sidebar-border px-5 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Contest
            </p>
            <p className="mt-1 text-sm font-semibold tracking-tight">{contest.title}</p>
          </div>
          <nav className="flex-1 overflow-y-auto px-2 py-3">
            <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Manage
            </p>
            <ul className="space-y-px">
              {items.map((item) => {
                const to = item.slug ? `${base}/${item.slug}` : base;
                const active = item.slug
                  ? pathname.startsWith(to)
                  : pathname === base;
                const Icon = item.icon;
                return (
                  <li key={item.slug || "overview"}>
                    <Link
                      to={to}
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
              to="/host"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3" strokeWidth={1.5} /> All contests
            </Link>
            <p className="mt-2 font-mono text-xs">HST-018 · v3.12.0</p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 items-center gap-3 border-b border-border bg-background px-6">
            <p className="text-sm font-medium tracking-tight">{contest.title}</p>
            {status === "live" && <StatusBadge tone="success">Live</StatusBadge>}
            {status === "scheduled" && <StatusBadge tone="info">Scheduled</StatusBadge>}
            {status === "draft" && <StatusBadge tone="muted">Draft</StatusBadge>}
            {status === "closed" && <StatusBadge tone="muted">Closed</StatusBadge>}
            <div className="ml-auto" ref={notifRef}>
              <div className="relative">
                <button
                  onClick={() => setOpenNotif((v) => !v)}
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
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
          <main className="min-w-0 flex-1 overflow-x-hidden px-6 py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
