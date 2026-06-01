const cloudinary = require("../config/cloudinay");
const streamifier = require("streamifier");

const uploadToCloudinary = (
  fileBuffer,
  folder,
  resource_type = "auto"
) => {

  return new Promise((resolve, reject) => {

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type,
      },

      (error, result) => {

        if (result) resolve(result);
        else reject(error);

      }
    );

    streamifier
      .createReadStream(fileBuffer)
      .pipe(stream);

  });

};

module.exports = uploadToCloudinary;