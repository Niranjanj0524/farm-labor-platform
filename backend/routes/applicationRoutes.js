const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    applyJob,
    getAppliedJobs,
    getApplicants,
    acceptApplication,
    rejectApplication,
    getLaborWorkHistory,
    getLaborDashboardStats
} = require("../controllers/applicationController");

// Labor Apply Job
router.post(
    "/apply/:jobId",
    authMiddleware,
    applyJob
);

// Labor Applied Jobs
router.get(
    "/my-applications",
    authMiddleware,
    getAppliedJobs
);

// Labor Work History
router.get(
    "/work-history",
    authMiddleware,
    getLaborWorkHistory
);

// Farmer Applicants
router.get(
    "/applicants",
    authMiddleware,
    getApplicants
);

router.get(
    "/dashboard-stats",
    authMiddleware,
    getLaborDashboardStats
);

// Accept Application
router.put(
    "/accept/:id",
    authMiddleware,
    acceptApplication
);

// Reject Application
router.put(
    "/reject/:id",
    authMiddleware,
    rejectApplication
);


module.exports = router;

