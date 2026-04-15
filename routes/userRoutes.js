const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/userController");

router.get("/profile", auth, controller.getProfile);
router.put("/profile", auth, controller.updateProfile);

module.exports = router;

app.use("/api/user", require("./routes/userRoutes"));