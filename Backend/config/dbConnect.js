const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

async function dbConnect() {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("DB connected successfully",);
    } catch (err) {
        console.log(err.message);
    }
}

module.exports = dbConnect;