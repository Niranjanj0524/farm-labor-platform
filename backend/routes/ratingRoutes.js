const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addRating,
    getMyRatings
} = require("../controllers/ratingController");

router.post(
    "/",
    authMiddleware,
    addRating
);

router.get(
    "/my-ratings",
    authMiddleware,
    getMyRatings
);

module.exports = router;