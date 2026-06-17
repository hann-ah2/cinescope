const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        movieId: {
            type: Number,
            required: true,
        },

        title: {
            type: String,
            required: true,
        },

        year: {
            type: Number,
            default: 0,
        },

        rating: {
            type: Number,
            default: 0,
        },

        genres: {
            type: [String],
            default: [],
        },

        overview: {
            type: String,
            default: "",
        },

        posterUrl: {
            type: String,
            default: "",
        },

        backdropUrl: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    },
);

// One user cannot save the same movie twice.
// Different users can still save the same movie.
favoriteSchema.index(
    {
        userId: 1,
        movieId: 1,
    },
    {
        unique: true,
    },
);

module.exports = mongoose.model("Favorite", favoriteSchema);