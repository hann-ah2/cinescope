import { cn } from "@/lib/utils";

/** Animated loading skeleton matching the MovieCard footprint. */
export function MovieCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-card ring-1 ring-border/60", className)}>
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <Shimmer />
      </div>
      <div className="space-y-2 p-3">
        <div className="relative h-3.5 w-3/4 overflow-hidden rounded bg-muted">
          <Shimmer />
        </div>
        <div className="relative h-3 w-1/3 overflow-hidden rounded bg-muted">
          <Shimmer />
        </div>
      </div>
    </div>
  );
}

function Shimmer() {
  return (
    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent [animation:shimmer_1.5s_infinite]" />
  );
}
