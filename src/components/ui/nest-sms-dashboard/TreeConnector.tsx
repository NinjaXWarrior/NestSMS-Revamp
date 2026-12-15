import { cn } from "@/lib/utils";

/**
 * Tree/branch connector shown to the left of each nested sidebar row.
 * Middle rows draw a vertical trunk + horizontal tee; the final row draws
 * a rounded L-shaped hook so the trunk visually terminates into the row.
 */
export function TreeConnector({
  isLast,
  className,
  borderClassName = "border-slate-200",
}: {
  isLast: boolean;
  className?: string;
  borderClassName?: string;
}) {
  if (isLast) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-0.5 left-0 h-[calc(50%+2px)] w-3.5 rounded-bl-md border-b border-l",
          borderClassName,
          className,
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-y-0 left-0 w-3.5", className)}
    >
      <span
        className={cn("absolute h-[calc(50%+2px)] w-full border-b border-l", borderClassName)}
      />
      <span className={cn("absolute top-1/2 bottom-0 border-l", borderClassName)} />
    </span>
  );
}
