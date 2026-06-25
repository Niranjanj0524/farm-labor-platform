const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    registerFarmer,
    loginFarmer,
    getFarmerDashboard,
    getFarmerProfile,
    updateFarmerProfile,
    changeFarmerPassword
} = require("../controllers/farmerController");

// ================= PUBLIC ROUTES =================

// Register Farmer
router.post("/register", registerFarmer);

// Login Farmer
router.post("/login", loginFarmer);

// ================= PROTECTED ROUTES =================

// Farmer Dashboard
router.get("/dashboard", authMiddleware, getFarmerDashboard);

router.get("/profile", authMiddleware, getFarmerProfile);

router.put("/profile", authMiddleware, updateFarmerProfile);

router.put("/change-password", authMiddleware, changeFarmerPassword);

module.exports = router;