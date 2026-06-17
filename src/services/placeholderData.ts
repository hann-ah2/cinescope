import type { Movie } from "@/types/movie";

/**
 * Curated placeholder catalog used until a real movie API key is configured.
 *
 * Posters/backdrops are intentionally left undefined so the UI renders elegant
 * generated gradient posters (see PosterImage). Swap in real `posterUrl` /
 * `backdropUrl` values — or replace this file entirely — once an API is wired.
 */
export const placeholderMovies: Movie[] = [
  {
    id: 1,
    title: "Echoes of Tomorrow",
    year: 2024,
    rating: 8.7,
    runtime: 142,
    genres: ["Sci-Fi", "Drama"],
    overview:
      "In a near future where memories can be traded like currency, a grief-stricken archivist discovers a recording that could rewrite the past — and threaten everyone she loves.",
    cast: [
      { id: 101, name: "Maya Okafor", character: "Dr. Lena Vos" },
      { id: 102, name: "Daniel Reyes", character: "Caleb" },
      { id: 103, name: "Ingrid Soto", character: "The Broker" },
      { id: 104, name: "Tomas Lindqvist", character: "Marek" },
    ],
  },
  {
    id: 2,
    title: "Crimson Harbor",
    year: 2023,
    rating: 7.9,
    runtime: 118,
    genres: ["Thriller", "Crime"],
    overview:
      "A retired detective is pulled back into the underworld when a smuggling ring resurfaces in the port town she swore she'd never return to.",
    cast: [
      { id: 105, name: "Rosa Delgado", character: "Det. Mara Quinn" },
      { id: 106, name: "Victor Hale", character: "Sull" },
      { id: 107, name: "Amara Boateng", character: "Captain Frey" },
    ],
  },
  {
    id: 3,
    title: "The Last Cartographer",
    year: 2024,
    rating: 8.3,
    runtime: 131,
    genres: ["Adventure", "Drama"],
    overview:
      "An aging mapmaker embarks on one final expedition to chart a vanishing glacier, confronting both the wilderness and the legacy he leaves behind.",
    cast: [
      { id: 108, name: "Henrik Vasquez", character: "Aldo" },
      { id: 109, name: "Lin Zhao", character: "June" },
      { id: 110, name: "Peter Mwangi", character: "Sam" },
    ],
  },
  {
    id: 4,
    title: "Neon Requiem",
    year: 2022,
    rating: 7.4,
    runtime: 109,
    genres: ["Action", "Sci-Fi"],
    overview:
      "A street-level courier becomes the unlikely guardian of an AI that holds the key to toppling a megacorporation's grip on the city.",
    cast: [
      { id: 111, name: "Kira Nakamura", character: "Riv" },
      { id: 112, name: "Marcus Bell", character: "Echo" },
    ],
  },
  {
    id: 5,
    title: "Where the Wildflowers Grow",
    year: 2023,
    rating: 8.1,
    runtime: 124,
    genres: ["Romance", "Drama"],
    overview:
      "Two strangers meet during a single long summer in the countryside and discover that the smallest moments can change the entire shape of a life.",
    cast: [
      { id: 113, name: "Clara Bennett", character: "Iris" },
      { id: 114, name: "Owen Pierce", character: "Theo" },
    ],
  },
  {
    id: 6,
    title: "Glass Mountain",
    year: 2021,
    rating: 7.6,
    runtime: 137,
    genres: ["Drama", "Mystery"],
    overview:
      "When a renowned climber disappears near the summit, his estranged daughter retraces his final ascent to uncover the truth he was hiding.",
    cast: [
      { id: 115, name: "Sofia Marin", character: "Elise" },
      { id: 116, name: "Jonah Carter", character: "Will" },
    ],
  },
  {
    id: 7,
    title: "Paper Lanterns",
    year: 2024,
    rating: 8.5,
    runtime: 112,
    genres: ["Animation", "Family"],
    overview:
      "A young girl and a forgetful spirit travel across a luminous spirit realm to deliver a single wish before the festival lights fade for good.",
    cast: [
      { id: 117, name: "Yuki Tanaka", character: "Mei (voice)" },
      { id: 118, name: "Grace Holloway", character: "Lantern (voice)" },
    ],
  },
  {
    id: 8,
    title: "Static",
    year: 2022,
    rating: 7.2,
    runtime: 98,
    genres: ["Horror", "Thriller"],
    overview:
      "After moving into a remote radio station, a night-shift host begins receiving broadcasts from a frequency that should not exist.",
    cast: [
      { id: 119, name: "Noah Frost", character: "Eli" },
      { id: 120, name: "Priya Raman", character: "Dana" },
    ],
  },
  {
    id: 9,
    title: "The Quiet Coup",
    year: 2023,
    rating: 8.0,
    runtime: 145,
    genres: ["Drama", "Thriller"],
    overview:
      "Inside the corridors of a fragile government, an idealistic aide must decide how far she'll go to stop a bloodless takeover from within.",
    cast: [
      { id: 121, name: "Adaeze Nwosu", character: "Funke" },
      { id: 122, name: "Stephen Royce", character: "Minister Hale" },
    ],
  },
  {
    id: 10,
    title: "Saltwater Kings",
    year: 2024,
    rating: 7.8,
    runtime: 121,
    genres: ["Adventure", "Action"],
    overview:
      "A crew of pearl divers risks everything on one last dive when they stumble onto a wreck that pirates have been hunting for decades.",
    cast: [
      { id: 123, name: "Mateo Cruz", character: "Dario" },
      { id: 124, name: "Hana Park", character: "Lulu" },
    ],
  },
  {
    id: 11,
    title: "Midnight Cartography",
    year: 2021,
    rating: 8.4,
    runtime: 116,
    genres: ["Mystery", "Crime"],
    overview:
      "A puzzle-maker is recruited to decode a series of cryptic maps left behind by a vanished heiress, each one leading deeper into a dangerous game.",
    cast: [
      { id: 125, name: "Eleanor Voss", character: "Cass" },
      { id: 126, name: "Idris Kane", character: "Det. Park" },
    ],
  },
  {
    id: 12,
    title: "Solar Drift",
    year: 2024,
    rating: 8.9,
    runtime: 156,
    genres: ["Sci-Fi", "Adventure"],
    overview:
      "Stranded after a failed mission, two astronauts must sail a damaged ship across the solar system using only the pressure of starlight.",
    cast: [
      { id: 127, name: "Ava Lindgren", character: "Cmdr. Soto" },
      { id: 128, name: "Reuben Adler", character: "Vance" },
    ],
  },
  {
    id: 13,
    title: "The Understudy",
    year: 2023,
    rating: 7.5,
    runtime: 103,
    genres: ["Drama", "Mystery"],
    overview:
      "When a Broadway star vanishes on opening night, her ambitious understudy seizes the spotlight — and inherits all of its secrets.",
    cast: [
      { id: 129, name: "Camille Dubois", character: "Nadia" },
      { id: 130, name: "Theo Marsh", character: "Director Lowell" },
    ],
  },
  {
    id: 14,
    title: "Ironwood",
    year: 2022,
    rating: 8.2,
    runtime: 139,
    genres: ["Action", "Drama"],
    overview:
      "A blacksmith in a war-torn frontier town must take up arms one final time to protect the family he built from the ashes of his old life.",
    cast: [
      { id: 131, name: "Gideon Walsh", character: "Cormac" },
      { id: 132, name: "Naomi Stern", character: "Edith" },
    ],
  },
  {
    id: 15,
    title: "Lighthouse 9",
    year: 2024,
    rating: 7.7,
    runtime: 107,
    genres: ["Sci-Fi", "Horror"],
    overview:
      "The lone keeper of an orbital lighthouse begins to suspect that the signal she's guarding is not warning ships away — but calling something closer.",
    cast: [
      { id: 133, name: "Bianca Rossi", character: "Keeper Yates" },
      { id: 134, name: "Samuel Otieno", character: "Control (voice)" },
    ],
  },
];
