import type { Movie } from "@/types/movie";
import { MovieCard } from "./MovieCard";
import { MovieCardSkeleton } from "./MovieCardSkeleton";
import { ErrorState } from "./ErrorState";

interface MovieRowProps {
  title: string;
  eyebrow?: string;
  movies: Movie[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

/** Horizontally scrollable, cinematic section row used on the home page. */
export function MovieRow({ title, eyebrow, movies, loading, error, onRetry }: MovieRowProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
        </div>
      </div>

      {error ? (
        <ErrorState onRetry={onRetry} compact />
      ) : (
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
          {(loading ? Array.from({ length: 8 }) : movies).map((movie, i) => (
            <div
              key={loading ? i : (movie as Movie).id}
              className="w-36 shrink-0 snap-start sm:w-44"
            >
              {loading ? (
                <MovieCardSkeleton />
              ) : (
                <MovieCard movie={movie as Movie} />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
