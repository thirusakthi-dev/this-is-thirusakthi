import { cn } from "@/lib/utils";

/** Small, quiet system readout + a static accent dot for a section corner. */
export function DiagnosticTag({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute bottom-5 right-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted/50",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
      <span>{code}</span>
    </div>
  );
}

export default DiagnosticTag;
