const Rating = require("../models/Rating");

const addRating = async (req, res) => {
    try {

        const { labor, job, stars, review } = req.body;

        const alreadyRated = await Rating.findOne({
            farmer: req.user.id,
            labor,
            job,
        });

        if (alreadyRated) {
            return res.status(400).json({
                success: false,
                message: "Already Rated"
            });
        }

        const rating = await Rating.create({
            farmer: req.user.id,
            labor,
            job,
            stars,
            review,
        });

        res.status(201).json({
            success: true,
            message: "Rating Added Successfully",
            rating,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


const getMyRatings = async (req, res) => {
    try {
        const ratings = await Rating.find({
            labor: req.user.id,
        })
        .populate("farmer", "name")
        .populate("job", "cropType workType")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            ratings,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    addRating,
    getMyRatings
};