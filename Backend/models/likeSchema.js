const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
    {
        // kis Blog ko like kr rahe
        blog: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Blog"
        },
        // kaun like kr raha
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    { timestamps: true },
);

const Like = mongoose.model("Like", likeSchema);

module.exports = Like;
