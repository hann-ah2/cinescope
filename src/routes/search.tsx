import { createFileRoute } from "@tanstack/react-router";
import { SearchX } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { MovieGrid } from "@/components/MovieGrid";
import { EmptyState } from "@/components/EmptyState";
import { useAsyncData } from "@/hooks/useAsyncData";
import { searchMovies } from "@/services/api";

interface SearchParams {
  q: string;
}

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    meta: [
      { title: "Search Movies — CineScope" },
      { name: "description", content: "Search the CineScope catalog by title or genre." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const query = q.trim();

  const { data, loading, error, reload } = useAsyncData(
    () => (query ? searchMovies(query) : Promise.resolve([])),
    [query],
  );

  const results = data ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-2xl font-bold sm:text-3xl">Search</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Find movies by title or genre across the catalog.
        </p>
        <div className="mt-5">
          <SearchBar initialValue={query} autoFocus />
        </div>
      </div>

      <div className="mt-10">
        {!query ? (
          <EmptyState
            icon={<SearchX className="h-7 w-7" />}
            title="Start your search"
            message="Type a movie title or genre above to explore the catalog."
          />
        ) : (
          <>
            {!loading && !error && results.length > 0 && (
              <p className="mb-5 text-sm text-muted-foreground">
                {results.length} result{results.length === 1 ? "" : "s"} for{" "}
                <span className="font-semibold text-foreground">&ldquo;{query}&rdquo;</span>
              </p>
            )}
            <MovieGrid
              movies={results}
              loading={loading}
              error={error}
              onRetry={reload}
              emptyTitle="No movies found"
              emptyMessage={`We couldn't find any movies matching "${query}". Try a different title or genre.`}
            />
          </>
        )}
      </div>
    </div>
  );
}
