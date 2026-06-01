const uploadToCloudinary = require("../utils/upload");

// Upload PDF (Resume)
module.exports.uploadResume = async (req, res) => {

  try {

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    const result = await uploadToCloudinary(
      file.buffer,
      "Mentora/Resumes",
      "raw" // IMPORTANT for PDF
    );

    res.status(200).json({
      message: "Resume uploaded successfully",
      url: result.secure_url,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};


// Upload Profile Image
module.exports.uploadImage = async (req, res) => {

  try {

    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    const result = await uploadToCloudinary(
      file.buffer,
      "Mentora/Images"
    );

    res.status(200).json({
      message: "Image uploaded successfully",
      url: result.secure_url,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};