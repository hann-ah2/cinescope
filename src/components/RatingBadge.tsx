import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingBadgeProps {
  rating: number;
  className?: string;
  size?: "sm" | "md";
}

export function RatingBadge({ rating, className, size = "sm" }: RatingBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-background/70 font-semibold text-primary backdrop-blur-sm",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        className,
      )}
    >
      <Star className={cn(size === "sm" ? "h-3 w-3" : "h-4 w-4", "fill-primary")} />
      {rating.toFixed(1)}
    </span>
  );
}
