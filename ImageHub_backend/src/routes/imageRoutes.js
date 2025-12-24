const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const { getPublicGallery } = require("../controllers/imageController");

const {
  uploadImage,
  getUserImages,
  togglePrivacy,
  generateShareLink,
  viewSharedImage,
} = require("../controllers/imageController.js");

// console.log({
//   uploadImage: typeof uploadImage,
//   getUserImages: typeof getUserImages,
//   togglePrivacy: typeof togglePrivacy,
//   generateShareLink: typeof generateShareLink,
//   viewSharedImage: typeof viewSharedImage,
// });

// Upload image (Protected)
router.post("/uploads", authMiddleware, upload.single("image"), uploadImage);

// Get logged-in user's images
router.get("/my-images", authMiddleware, getUserImages);

/* STEP 3: Privacy Control */
router.patch("/:id/privacy", authMiddleware, togglePrivacy);

/* STEP 4: Secure Sharing */
router.post("/share/:id", authMiddleware, generateShareLink);

/* STEP 4: Public Access */
router.get("/view/shared/:token", viewSharedImage);

router.get("/public", authMiddleware, getPublicGallery);

module.exports = router;
