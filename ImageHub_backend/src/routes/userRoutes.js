const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { updateProfile } = require("../controllers/userController");

/* Update user interests */
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;