const express = require("express");
const router = express.Router();

const {
    getTrendingMovies,
    getPopularMovies,
    getTopRatedMovies,
    searchMovies,
    getMovieById,
    getSimilarMovies,
} = require("../controllers/movieController");

router.get("/trending", getTrendingMovies);
router.get("/popular", getPopularMovies);
router.get("/top-rated", getTopRatedMovies);
router.get("/search", searchMovies);

router.get("/:id/similar", getSimilarMovies);
router.get("/:id", getMovieById);

module.exports = router;