const express = require("express");
const router = express.Router();

const {
    getFavorites,
    addFavorite,
    deleteFavorite,
} = require("../controllers/favoriteController");

const protect = require("../middleware/authMiddleware");

// Every route below this line requires a valid login token.
router.use(protect);

router.get("/", getFavorites);
router.post("/", addFavorite);
router.delete("/:movieId", deleteFavorite);

module.exports = router;