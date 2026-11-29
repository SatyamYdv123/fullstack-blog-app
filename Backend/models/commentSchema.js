const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
    {
        // Kya comment hai
        comment: {
            type: String,
            required: true
        },
        // Kis blog pr comment kar rahe
        blog: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Blog"
        },
        // Kaun comment kar raha
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        likes: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ],

        // for nested comment
        replies: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Comment"
            }
        ],
        parentComment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Comment",
            default:null
        }
    },
    { timestamps: true },
);

const Comment = mongoose.model("Comment", commentSchema);

module.exports = Comment;
