import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Clock, Calendar, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PosterImage } from "@/components/PosterImage";
import { MovieGrid } from "@/components/MovieGrid";
import { ErrorState } from "@/components/ErrorState";
import { useAsyncData } from "@/hooks/useAsyncData";
import { useFavorites } from "@/context/FavoritesContext";
import { getMovieById, getSimilarMovies } from "@/services/api";

export const Route = createFileRoute("/movie/$movieId")({
  head: () => ({
    meta: [
      { title: "Movie Details — CineScope" },
      { name: "description", content: "View movie details, cast and similar titles on CineScope." },
    ],
  }),
  component: MovieDetailsPage,
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <ErrorState title="Couldn't load this movie" message="Please try again in a moment." />
    </div>
  ),
});

function MovieDetailsPage() {
  const { movieId } = Route.useParams();
  const id = Number(movieId);

  const movie = useAsyncData(() => getMovieById(id), [id]);
  const similar = useAsyncData(() => getSimilarMovies(id), [id]);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (movie.loading) return <DetailsSkeleton />;

  if (movie.error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <ErrorState onRetry={movie.reload} />
      </div>
    );
  }

  if (!movie.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <ErrorState
          title="Movie not found"
          message="The movie you're looking for doesn't exist or has been removed."
        />
        <div className="mt-6 text-center">
          <Button asChild variant="secondary">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const data = movie.data;
  const favorite = isFavorite(data.id);

  return (
    <div>
      {/* Backdrop header */}
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 scale-110 blur-2xl">
          <PosterImage movie={data} priority />
        </div>
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="mb-6 -ml-2 text-muted-foreground hover:text-foreground"
          >
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>

          <div className="grid gap-8 md:grid-cols-[260px_1fr]">
            <div className="mx-auto w-44 sm:w-52 md:mx-0 md:w-full">
              <div className="aspect-[2/3] overflow-hidden rounded-2xl shadow-poster ring-1 ring-border/60">
                <PosterImage movie={data} priority />
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h1 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl text-balance">
                {data.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <Star className="h-4 w-4 fill-primary" />
                  {data.rating.toFixed(1)}
                  <span className="font-normal text-muted-foreground">/ 10</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {data.year}
                </span>
                {data.runtime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {formatRuntime(data.runtime)}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {data.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/85 sm:text-base">
                {data.overview}
              </p>

              <div className="mt-7">
                <Button
                  size="lg"
                  variant={favorite ? "secondary" : "default"}
                  onClick={() => toggleFavorite(data)}
                  className="gap-2"
                >
                  <Heart className={cn("h-5 w-5", favorite && "fill-destructive text-destructive")} />
                  {favorite ? "Saved to favorites" : "Add to favorites"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        {/* Cast */}
        {data.cast && data.cast.length > 0 && (
          <section>
            <h2 className="mb-5 font-display text-xl font-bold sm:text-2xl">Cast</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {data.cast.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 p-3"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary font-semibold text-primary">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{member.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{member.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar movies */}
        <section>
          <h2 className="mb-5 font-display text-xl font-bold sm:text-2xl">Similar Movies</h2>
          <MovieGrid
            movies={similar.data ?? []}
            loading={similar.loading}
            error={similar.error}
            onRetry={similar.reload}
            skeletonCount={6}
            emptyTitle="No similar movies"
            emptyMessage="We couldn't find related titles for this movie."
          />
        </section>
      </div>
    </div>
  );
}

function formatRuntime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function DetailsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-[260px_1fr]">
        <div className="mx-auto aspect-[2/3] w-44 animate-pulse rounded-2xl bg-muted sm:w-52 md:w-full" />
        <div className="space-y-4">
          <div className="h-9 w-2/3 animate-pulse rounded bg-muted" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
          <div className="flex gap-2">
            <div className="h-7 w-20 animate-pulse rounded-full bg-muted" />
            <div className="h-7 w-20 animate-pulse rounded-full bg-muted" />
          </div>
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-11 w-44 animate-pulse rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}
