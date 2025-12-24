const Image = require("../models/Image");
const Share = require("../models/Share");
const crypto = require("crypto");


//   UPLOAD IMAGE

exports.uploadImage = async (req, res) => {
  try {
    console.log("FILE:", req.file);
    console.log("BODY:", req.body);

    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const { title, description, category, isPublic } = req.body;

    const image = await Image.create({
      user: req.user.id,
      title,
      description,
      category,
      imageUrl: `/uploads/${req.file.filename}`,
      isPublic: isPublic !== undefined ? isPublic : true,
    });

    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


  // GET USER IMAGES

exports.getUserImages = async (req, res) => {
  try {
    const images = await Image.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//   STEP 3: TOGGLE PRIVACY

exports.togglePrivacy = async (req, res) => {
  try {
    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    image.isPublic = !image.isPublic;
    await image.save();

    res.json({
      message: "Privacy updated successfully",
      isPublic: image.isPublic,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//   STEP 4: GENERATE SHARE LINK

exports.generateShareLink = async (req, res) => {
  try {
    const { expiresInHours } = req.body;

    if (!expiresInHours) {
      return res.status(400).json({ message: "expiresInHours is required" });
    }

    const image = await Image.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const expiresAt = new Date(
      Date.now() + Number(expiresInHours) * 60 * 60 * 1000
    );

    await Share.create({
      imageId: image._id,
      token,
      expiresAt,
    });

    res.json({
      shareLink: `http://localhost:5000/api/images/view/shared/${token}`,
      expiresAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//   STEP 4: VIEW SHARED IMAGE (PUBLIC)
exports.viewSharedImage = async (req, res) => {
  try {
    const share = await Share.findOne({ token: req.params.token }).populate(
      "imageId"
    );

    if (!share) {
      return res.status(404).json({ message: "Invalid share link" });
    }

    if (share.expiresAt.getTime() < Date.now()) {
      return res.status(410).json({ message: "Link Expired" });
    }

    res.json(share.imageId);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* =========================
   PUBLIC GALLERY (INTEREST-BASED)
========================= */
exports.getPublicGallery = async (req, res) => {
  try {
    const userInterests = req.user.interests || [];
    const { category } = req.query;

    const matchStage = {
      isPublic: true,
    };

    if (category) {
      matchStage.category = category;
    }

    const images = await Image.aggregate([
      { $match: matchStage },

      {
        $addFields: {
          interestMatch: {
            $cond: [
              { $in: ["$category", userInterests] },
              1,
              0,
            ],
          },
        },
      },

      { $sort: { interestMatch: -1, createdAt: -1 } },

      { $project: { interestMatch: 0 } },
    ]);

    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

