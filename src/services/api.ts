import type { Movie } from "@/types/movie";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

export const TOKEN_STORAGE_KEY = "cinescope_token";
export const hasApiKey = true;

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

function getStoredToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

function getAuthHeaders(): Record<string, string> {
  const token = getStoredToken();

  return token
    ? {
      Authorization: `Bearer ${token}`,
    }
    : {};
}

async function fetchFromBackend<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.message || "Failed to fetch data from backend",
    );
  }

  return response.json();
}

/* Movie routes */

export async function getTrendingMovies(): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>("/movies/trending");
}

export async function getPopularMovies(): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>("/movies/popular");
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>("/movies/top-rated");
}

export async function getMovieById(
  id: number,
): Promise<Movie | null> {
  return fetchFromBackend<Movie>(`/movies/${id}`);
}

export async function getSimilarMovies(
  id: number,
): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>(`/movies/${id}/similar`);
}

export async function searchMovies(
  query: string,
): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>(
    `/movies/search?query=${encodeURIComponent(query)}`,
  );
}

/* Authentication routes */

export async function registerUser(
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  return fetchFromBackend<AuthResponse>("/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });
}

export async function loginUser(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return fetchFromBackend<AuthResponse>("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });
}

export async function getCurrentUser(): Promise<User> {
  const response = await fetchFromBackend<{ user: User }>(
    "/auth/me",
    {
      headers: {
        ...getAuthHeaders(),
      },
    },
  );

  return response.user;
}

/* Favorite routes */

export async function getFavorites(): Promise<Movie[]> {
  return fetchFromBackend<Movie[]>("/favorites", {
    headers: {
      ...getAuthHeaders(),
    },
  });
}

export async function addFavorite(
  movie: Movie,
): Promise<Movie> {
  return fetchFromBackend<Movie>("/favorites", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(movie),
  });
}

export async function removeFavorite(
  movieId: number,
): Promise<void> {
  await fetchFromBackend<{ message: string }>(
    `/favorites/${movieId}`,
    {
      method: "DELETE",
      headers: {
        ...getAuthHeaders(),
      },
    },
  );
}