import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  accent,
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  accent?: "warning" | "danger" | "muted";
  className?: string;
}) {
  return (
    <div className={cn("border border-border bg-card p-4", className)}>
      <div className="flex items-start justify-between">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {accent && (
          <span
            className={cn(
              "size-1.5",
              accent === "warning" && "bg-[color:var(--warning)]",
              accent === "danger" && "bg-destructive",
              accent === "muted" && "bg-muted-foreground",
            )}
          />
        )}
      </div>
      <p className="mt-3 text-3xl font-light tracking-tight tabular-nums">{value}</p>
      {hint && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
