import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Movie } from "@/types/movie";
import { useAuth } from "@/context/AuthContext";

import {
  addFavorite as addFavoriteToBackend,
  getFavorites,
  removeFavorite as removeFavoriteFromBackend,
} from "@/services/api";

interface FavoritesContextValue {
  favorites: Movie[];
  count: number;
  loading: boolean;
  isFavorite: (movieId: number) => boolean;
  toggleFavorite: (movie: Movie) => Promise<void>;
}

const FavoritesContext =
  createContext<FavoritesContextValue | undefined>(undefined);

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({
  children,
}: FavoritesProviderProps) {
  const { user, loading: authLoading } = useAuth();

  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      if (authLoading) {
        return;
      }

      if (!user) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const savedFavorites = await getFavorites();
        setFavorites(savedFavorites);
      } catch (error) {
        console.error("Failed to load favorites:", error);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();
  }, [user, authLoading]);

  const isFavorite = useCallback(
    (movieId: number) => {
      return favorites.some((movie) => movie.id === movieId);
    },
    [favorites],
  );

  const toggleFavorite = useCallback(
    async (movie: Movie) => {
      if (!user) {
        window.location.assign("/login");
        return;
      }

      const alreadyFavorite = favorites.some(
        (favorite) => favorite.id === movie.id,
      );

      try {
        if (alreadyFavorite) {
          await removeFavoriteFromBackend(movie.id);

          setFavorites((currentFavorites) =>
            currentFavorites.filter(
              (favorite) => favorite.id !== movie.id,
            ),
          );

          return;
        }

        const savedMovie = await addFavoriteToBackend(movie);

        setFavorites((currentFavorites) => {
          const exists = currentFavorites.some(
            (favorite) => favorite.id === savedMovie.id,
          );

          if (exists) {
            return currentFavorites;
          }

          return [savedMovie, ...currentFavorites];
        });
      } catch (error) {
        console.error("Failed to update favorite:", error);
      }
    },
    [favorites, user],
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        count: favorites.length,
        loading,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider",
    );
  }

  return context;
}