import { cn } from "../../lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-surface-500 border-t-green-500 w-6 h-6",
        className
      )}
    />
  );
}
