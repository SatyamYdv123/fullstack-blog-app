const cloudinaryConfig = require("../config/cloudinaryConfig");
const cloudinary = require("cloudinary").v2;

async function uploadImage(imagePath) {
    try {
        const result = await cloudinary.uploader.upload(imagePath, {  // Upload the image to Cloudinary
            folder: "blog app",  // Specify the folder in Cloudinary where the image will be stored
        });
        return result;
    } catch (err) {
        console.log(err);
    }
}

async function deleteImageFromCloudinary(imageId) {
    try {
        await cloudinary.uploader.destroy(imageId);  // Delete the image from Cloudinary using the image ID
    } catch (err) {
        console.log(err);
    }
}

module.exports = { uploadImage, deleteImageFromCloudinary };  // Export the uploadImage and deleteImageFromCloudinary functions