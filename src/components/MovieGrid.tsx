import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";
import { MovieCard } from "./MovieCard";
import { MovieCardSkeleton } from "./MovieCardSkeleton";
import { ErrorState } from "./ErrorState";
import { EmptyState } from "./EmptyState";

interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
  skeletonCount?: number;
  emptyTitle?: string;
  emptyMessage?: string;
  className?: string;
}

/** Responsive poster grid that handles loading, error and empty states. */
export function MovieGrid({
  movies,
  loading,
  error,
  onRetry,
  skeletonCount = 12,
  emptyTitle = "Nothing here yet",
  emptyMessage = "There are no movies to show.",
  className,
}: MovieGridProps) {
  if (error) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (loading) {
    return (
      <div className={cn(gridClasses, className)}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return <EmptyState title={emptyTitle} message={emptyMessage} />;
  }

  return (
    <div className={cn(gridClasses, className)}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

const gridClasses =
  "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";
