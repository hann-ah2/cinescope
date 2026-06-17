import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieGrid } from "@/components/MovieGrid";
import { EmptyState } from "@/components/EmptyState";
import { useFavorites } from "@/context/FavoritesContext";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "My Favorites — CineScope" },
      { name: "description", content: "Your personal saved movie watchlist on CineScope." },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-destructive/15 text-destructive">
          <Heart className="h-5 w-5 fill-destructive" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">My Favorites</h1>
          <p className="text-sm text-muted-foreground">
            {favorites.length > 0
              ? `${favorites.length} saved movie${favorites.length === 1 ? "" : "s"}`
              : "Movies you save will appear here"}
          </p>
        </div>
      </div>

      <div className="mt-8">
        {favorites.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-7 w-7" />}
            title="No favorites yet"
            message="Tap the heart on any movie to add it to your watchlist. Your favorites are saved on this device."
            action={
              <Button asChild>
                <Link to="/">Browse movies</Link>
              </Button>
            }
          />
        ) : (
          <MovieGrid movies={favorites} />
        )}
      </div>
    </div>
  );
}
