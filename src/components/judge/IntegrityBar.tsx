import { cn } from "@/lib/utils";

export function IntegrityBar({
  label,
  value,
  warn,
}: {
  label: string;
  value: number;
  warn?: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <span className="font-mono text-xs tabular-nums">{value}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full bg-muted">
        <div
          className={cn(
            "h-full",
            warn ? "bg-[color:var(--warning)]" : "bg-foreground/70",
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
