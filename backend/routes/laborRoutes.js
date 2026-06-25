const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  registerLabor,
  loginLabor,
  getLaborProfile,
  updateLaborProfile,
  changeLaborPassword
} = require("../controllers/laborController");

router.post("/register", registerLabor);

router.post("/login", loginLabor);

router.get("/profile", authMiddleware, getLaborProfile);

router.put("/profile", authMiddleware, updateLaborProfile);


router.put("/change-password", authMiddleware, changeLaborPassword);

module.exports = router;