import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";
import { useFavorites } from "@/context/FavoritesContext";
import { PosterImage } from "./PosterImage";
import { RatingBadge } from "./RatingBadge";

interface MovieCardProps {
  movie: Movie;
  className?: string;
  priority?: boolean;
}

export function MovieCard({ movie, className, priority }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  return (
    <Link
      to="/movie/$movieId"
      params={{ movieId: String(movie.id) }}
      className={cn(
        "group relative block overflow-hidden rounded-xl bg-card shadow-poster ring-1 ring-border/60 transition-all duration-300 hover:-translate-y-1 hover:ring-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <PosterImage movie={movie} priority={priority} />
        </div>

        {/* Gradient overlay revealed on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <RatingBadge rating={movie.rating} className="absolute left-2 top-2 shadow-sm" />

        <button
          type="button"
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(movie);
          }}
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-sm transition-colors hover:bg-background"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-all",
              favorite ? "fill-destructive text-destructive" : "text-foreground",
            )}
          />
        </button>

        {/* Hover meta */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex flex-wrap gap-1.5">
            {(movie.genres ?? []).slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-secondary/80 px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3">
        <h3 className="truncate font-display text-sm font-semibold text-foreground">
          {movie.title}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{movie.year}</p>
      </div>
    </Link>
  );
}
