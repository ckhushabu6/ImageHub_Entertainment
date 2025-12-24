const User = require("../models/User");

/* =========================
   UPDATE USER PROFILE (INTERESTS)
========================= */
exports.updateProfile = async (req, res) => {
  try {
    const { interests } = req.body;

    if (!Array.isArray(interests)) {
      return res
        .status(400)
        .json({ message: "Interests must be an array" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { interests },
      { new: true }
    ).select("-password");

    res.json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
