const axios = require("axios");

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function mapMovie(movie) {
    return {
        id: movie.id,
        title: movie.title || "Untitled",
        year: movie.release_date ? Number(movie.release_date.slice(0, 4)) : 0,
        rating: movie.vote_average || 0,
        genres: [],
        overview: movie.overview || "No overview available.",
        posterUrl: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "",
        backdropUrl: movie.backdrop_path
            ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
            : "",
    };
}

exports.getTrendingMovies = async (req, res) => {
    try {
        const response = await axios.get(
            "https://api.themoviedb.org/3/trending/movie/week",
            {
                params: {
                    api_key: process.env.TMDB_API_KEY,
                },
            }
        );

        const movies = response.data.results.map(mapMovie);
        res.json(movies);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch trending movies",
        });
    }
};
exports.getPopularMovies = async (req, res) => {
    try {
        const response = await axios.get("https://api.themoviedb.org/3/movie/popular", {
            params: { api_key: process.env.TMDB_API_KEY },
        });

        res.json(response.data.results.map(mapMovie));
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch popular movies" });
    }
};

exports.getTopRatedMovies = async (req, res) => {
    try {
        const response = await axios.get("https://api.themoviedb.org/3/movie/top_rated", {
            params: { api_key: process.env.TMDB_API_KEY },
        });

        res.json(response.data.results.map(mapMovie));
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch top rated movies" });
    }
};
exports.getMovieById = async (req, res) => {
    try {
        const movieId = req.params.id;

        const response = await axios.get(
            `https://api.themoviedb.org/3/movie/${movieId}`,
            {
                params: {
                    api_key: process.env.TMDB_API_KEY,
                    append_to_response: "credits",
                },
            }
        );

        const movie = response.data;

        const mappedMovie = {
            ...mapMovie(movie),

            // The movie details endpoint provides full genre objects
            genres: Array.isArray(movie.genres)
                ? movie.genres.map((genre) => genre.name)
                : [],

            runtime: movie.runtime || undefined,

            cast: Array.isArray(movie.credits?.cast)
                ? movie.credits.cast.slice(0, 8).map((person) => ({
                    id: person.id,
                    name: person.name,
                    character: person.character || "Unknown role",
                    profileUrl: person.profile_path
                        ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                        : undefined,
                }))
                : [],
        };

        res.json(mappedMovie);
    } catch (error) {
        console.error(
            "Movie details error:",
            error.response?.data || error.message
        );

        if (error.response?.status === 404) {
            return res.status(404).json({
                message: "Movie not found",
            });
        }

        res.status(500).json({
            message: "Failed to fetch movie details",
        });
    }
};

exports.getSimilarMovies = async (req, res) => {
    try {
        const movieId = req.params.id;

        const response = await axios.get(
            `https://api.themoviedb.org/3/movie/${movieId}/similar`,
            {
                params: {
                    api_key: process.env.TMDB_API_KEY,
                },
            }
        );

        const movies = response.data.results
            .map(mapMovie)
            .slice(0, 6);

        res.json(movies);
    } catch (error) {
        console.error(
            "Similar movies error:",
            error.response?.data || error.message
        );

        res.status(500).json({
            message: "Failed to fetch similar movies",
        });
    }
};
exports.searchMovies = async (req, res) => {
    try {
        const query = req.query.query?.trim();

        if (!query) {
            return res.json([]);
        }

        const response = await axios.get(
            "https://api.themoviedb.org/3/search/movie",
            {
                params: {
                    api_key: process.env.TMDB_API_KEY,
                    query: query,
                    language: "en-US",
                    include_adult: false,
                },
            }
        );

        const movies = response.data.results.map(mapMovie);

        res.json(movies);
    } catch (error) {
        console.error(
            "Search movies error:",
            error.response?.data || error.message
        );

        res.status(500).json({
            message: "Failed to search movies",
        });
    }
};