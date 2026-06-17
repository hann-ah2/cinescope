const Favorite = require("../models/Favorite");

function formatFavorite(favorite) {
    return {
        id: favorite.movieId,
        title: favorite.title,
        year: favorite.year,
        rating: favorite.rating,
        genres: favorite.genres || [],
        overview: favorite.overview,
        posterUrl: favorite.posterUrl,
        backdropUrl: favorite.backdropUrl,
    };
}

exports.getFavorites = async (req, res) => {
    try {
        const favorites = await Favorite.find({
            userId: req.userId,
        }).sort({
            createdAt: -1,
        });

        res.json(favorites.map(formatFavorite));
    } catch (error) {
        console.error("Get favorites error:", error.message);

        res.status(500).json({
            message: "Failed to fetch favorites",
        });
    }
};

exports.addFavorite = async (req, res) => {
    try {
        const movie = req.body;

        if (!movie.id || !movie.title) {
            return res.status(400).json({
                message: "Movie ID and title are required",
            });
        }

        const favorite = await Favorite.findOneAndUpdate(
            {
                userId: req.userId,
                movieId: movie.id,
            },
            {
                userId: req.userId,
                movieId: movie.id,
                title: movie.title,
                year: movie.year || 0,
                rating: movie.rating || 0,
                genres: movie.genres || [],
                overview: movie.overview || "",
                posterUrl: movie.posterUrl || "",
                backdropUrl: movie.backdropUrl || "",
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            },
        );

        res.status(201).json(formatFavorite(favorite));
    } catch (error) {
        console.error("Add favorite error:", error.message);

        res.status(500).json({
            message: "Failed to add favorite",
        });
    }
};

exports.deleteFavorite = async (req, res) => {
    try {
        const movieId = Number(req.params.movieId);

        if (Number.isNaN(movieId)) {
            return res.status(400).json({
                message: "Invalid movie ID",
            });
        }

        const deletedFavorite = await Favorite.findOneAndDelete({
            userId: req.userId,
            movieId,
        });

        if (!deletedFavorite) {
            return res.status(404).json({
                message: "Favorite not found",
            });
        }

        res.json({
            message: "Favorite removed successfully",
        });
    } catch (error) {
        console.error("Delete favorite error:", error.message);

        res.status(500).json({
            message: "Failed to remove favorite",
        });
    }
};