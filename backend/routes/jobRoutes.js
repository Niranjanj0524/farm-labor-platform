const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createJob,
    getFarmerJobs,
    getAvailableJobs,
    updateJob,
    deleteJob,
    getJobById,
    completeJob,
    getDashboardStats,
    getWorkHistory
} = require("../controllers/jobController");

// Create Job
router.post(
    "/",
    authMiddleware,
    createJob
);

// Farmer Jobs
router.get(
    "/my-jobs",
    authMiddleware,
    getFarmerJobs
);

// Available Jobs
router.get(
    "/available",
    authMiddleware,
    getAvailableJobs
);

// Dashboard Stats
router.get(
    "/dashboard-stats",
    authMiddleware,
    getDashboardStats
);

// Farmer Work History
router.get(
    "/work-history",
    authMiddleware,
    getWorkHistory
);

// Complete Job
router.put(
    "/complete/:id",
    authMiddleware,
    completeJob
);

// Update Job
router.put(
    "/:id",
    authMiddleware,
    updateJob
);

// Delete Job
router.delete(
    "/:id",
    authMiddleware,
    deleteJob
);

// Get Job By ID
router.get(
    "/:id",
    authMiddleware,
    getJobById
);

module.exports = router;