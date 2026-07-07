import { useRef, useState } from "react";
import { FileText, Upload, X, Sparkles } from "lucide-react";

export function PdfUploadField({
  label,
  helper,
  aiNote,
}: {
  label: string;
  helper?: string;
  aiNote?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        {helper && <span className="text-[11px] text-muted-foreground">{helper}</span>}
      </div>
      <input
        ref={ref}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) setFile({ name: f.name, size: f.size });
        }}
      />
      {file ? (
        <div className="flex items-center gap-3 border border-border bg-background px-3 py-2.5">
          <FileText className="size-4 text-muted-foreground" strokeWidth={1.5} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{file.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {(file.size / 1024).toFixed(1)} KB · PDF
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFile(null)}
            className="border border-border p-1.5 hover:bg-muted"
            aria-label="Remove file"
          >
            <X className="size-3.5" strokeWidth={1.5} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="flex w-full items-center gap-3 border border-dashed border-border bg-background px-3 py-4 text-left hover:bg-muted/50"
        >
          <Upload className="size-4 text-muted-foreground" strokeWidth={1.5} />
          <div>
            <p className="text-sm">Upload PDF</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Drop or click to select
            </p>
          </div>
        </button>
      )}
      {aiNote && (
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <Sparkles className="size-3" strokeWidth={1.5} /> {aiNote}
        </p>
      )}
    </div>
  );
}
