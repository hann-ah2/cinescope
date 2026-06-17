import { Film } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

/**
 * Renders a movie poster. When a real `posterUrl` exists it shows the image;
 * otherwise it generates an elegant, deterministic gradient poster so the grid
 * always looks intentional even without a connected image API.
 */

const GRADIENTS = [
  "from-[oklch(0.45_0.14_265)] to-[oklch(0.22_0.05_280)]",
  "from-[oklch(0.5_0.13_25)] to-[oklch(0.24_0.06_15)]",
  "from-[oklch(0.48_0.12_180)] to-[oklch(0.22_0.05_200)]",
  "from-[oklch(0.52_0.14_140)] to-[oklch(0.24_0.06_160)]",
  "from-[oklch(0.5_0.15_320)] to-[oklch(0.24_0.06_300)]",
  "from-[oklch(0.55_0.13_60)] to-[oklch(0.26_0.07_40)]",
  "from-[oklch(0.46_0.12_240)] to-[oklch(0.2_0.05_255)]",
];

interface PosterImageProps {
  movie: Movie;
  className?: string;
  priority?: boolean;
}

export function PosterImage({ movie, className, priority }: PosterImageProps) {
  if (movie.posterUrl) {
    return (
      <img
        src={movie.posterUrl}
        alt={`${movie.title} poster`}
        loading={priority ? "eager" : "lazy"}
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }

  const gradient = GRADIENTS[movie.id % GRADIENTS.length];

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-4 text-center",
        gradient,
        className,
      )}
      aria-label={`${movie.title} poster`}
    >
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(oklch(1_0_0/0.4)_1px,transparent_1px)] [background-size:14px_14px]" />
      <Film className="mb-3 h-8 w-8 text-foreground/70" strokeWidth={1.5} />
      <span className="font-display text-base font-semibold leading-tight text-foreground/95 text-balance">
        {movie.title}
      </span>
      <span className="mt-1 text-xs font-medium text-foreground/55">{movie.year}</span>
    </div>
  );
}
