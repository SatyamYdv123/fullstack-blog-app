const cloudinary = require("cloudinary").v2;  // Import the Cloudinary library
const dotenv = require("dotenv");
dotenv.config();

async function cloudinaryConfig() {
    try {
        await cloudinary.config({  // Configure Cloudinary with your credentials
            cloud_name: process.env.CLOUDINARY_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });
        console.log("Cloudinary configuration successfull");
    } catch (err) {
        console.log(err.message);
    }
}

module.exports = cloudinaryConfig;