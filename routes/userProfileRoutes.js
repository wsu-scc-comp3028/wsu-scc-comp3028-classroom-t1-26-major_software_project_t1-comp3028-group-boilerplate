const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/userController");

// Get user profile
router.get("/profile", auth, controller.getProfile);

// Update user profile
router.put("/profile", auth, controller.updateProfile);

module.exports = router;