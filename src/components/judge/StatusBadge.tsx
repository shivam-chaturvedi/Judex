import { cn } from "@/lib/utils";

type Tone = "default" | "warning" | "danger" | "success" | "muted" | "info";
const toneClass: Record<Tone, string> = {
  default: "border-border bg-background text-foreground",
  muted: "border-border bg-muted text-muted-foreground",
  warning: "border-[color:var(--warning)]/40 bg-[color:var(--warning)]/10 text-[color:var(--warning)]",
  danger: "border-destructive/40 bg-destructive/10 text-destructive",
  success: "border-[color:var(--success)]/40 bg-[color:var(--success)]/10 text-[color:var(--success)]",
  info: "border-foreground/30 bg-foreground/[0.04] text-foreground",
};

export function StatusBadge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        toneClass[tone],
        className,
      )}
    >
      <span className="size-1 bg-current opacity-70" />
      {children}
    </span>
  );
}
