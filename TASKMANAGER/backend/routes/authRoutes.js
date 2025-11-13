const express  = require("express");
const {registerUser,loginUser , getUserProfile , updateUserProfile} = require("../controllers/authController");
const {protect} = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/profile",protect, getUserProfile);
router.post("/profile",protect, updateUserProfile);

module.exports = router;