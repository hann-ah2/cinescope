import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { MovieRow } from "@/components/MovieRow";
import { useAsyncData } from "@/hooks/useAsyncData";
import { getPopularMovies, getTopRatedMovies, getTrendingMovies } from "@/services/api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CineScope — Discover Trending & Top-Rated Movies" },
      {
        name: "description",
        content:
          "Browse trending, popular and top-rated movies on CineScope. Search the catalog and save your favorites.",
      },
      { property: "og:title", content: "CineScope — Discover Movies" },
      {
        property: "og:description",
        content: "Browse trending, popular and top-rated movies and save your favorites.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const trending = useAsyncData(getTrendingMovies);
  const popular = useAsyncData(getPopularMovies);
  const topRated = useAsyncData(getTopRatedMovies);

  return (
    <div>
      <Hero />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6">
        <MovieRow
          eyebrow="Right now"
          title="Trending This Week"
          movies={trending.data ?? []}
          loading={trending.loading}
          error={trending.error}
          onRetry={trending.reload}
        />
        <MovieRow
          eyebrow="Audience picks"
          title="Popular Movies"
          movies={popular.data ?? []}
          loading={popular.loading}
          error={popular.error}
          onRetry={popular.reload}
        />
        <MovieRow
          eyebrow="Critically acclaimed"
          title="Top Rated"
          movies={topRated.data ?? []}
          loading={topRated.loading}
          error={topRated.error}
          onRetry={topRated.reload}
        />
      </div>
    </div>
  );
}
