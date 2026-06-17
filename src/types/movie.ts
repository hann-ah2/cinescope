/**
 * Shared domain types for CineScope.
 *
 * These intentionally mirror a common movie API shape (e.g. TMDB) so that
 * swapping the placeholder data layer for a real API is a drop-in change.
 */

export interface CastMember {
  id: number;
  name: string;
  character: string;
  /** Optional headshot URL. Falls back to initials avatar when absent. */
  profileUrl?: string;
}

export interface Movie {
  id: number;
  title: string;
  /** Release year as a number for easy sorting/formatting. */
  year: number;
  /** Rating out of 10. */
  rating: number;
  genres: string[];
  overview: string;
  /** Optional poster image URL. When absent, a generated gradient poster is shown. */
  posterUrl?: string;
  /** Optional wide backdrop URL used on the details page. */
  backdropUrl?: string;
  /** Runtime in minutes. */
  runtime?: number;
  cast?: CastMember[];
}

export type MovieCategory = "trending" | "popular" | "topRated";
