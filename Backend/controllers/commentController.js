const Blog = require("../models/blogSchema");
const Comment = require("../models/commentSchema");

async function addComment(req, res) {
    try {
        const creater = req.user; // user id
        const { id } = req.params; //blog id
        const { comment } = req.body;

        if (!comment) {
            return res.status(400).json({
                message: "Please enter the comment"
            });
        }

        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found",
            });
        }

        // Create the comment
        const newComment = await Comment.create({
            comment,
            blog: id,
            user: creater
        }).then((comment) => {
            return comment.populate({
                path: "user",
                select: "name email"
            });
        });


        await Blog.findByIdAndUpdate(id, { $push: { comments: newComment._id } });

        return res.status(200).json({
            succes: true,
            message: "Comment added succesfully",
            newComment
        });

    } catch (err) {
        console.log("COMMENT ERROR:", err);
        return res.status(500).json({
            message: err.message,
        });
    }
}

async function deleteComment(req, res) {
    try {
        const userId = req.user;    // user id
        const { id } = req.params;     // comment id 

        const comment = await Comment.findById(id).populate({
            path: "blog",
            select: "creater"
        });

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found",
            });
        }

        if (comment.user != userId && comment.blog.creater != userId) {
            return res.status(403).json({
                message: "You are not authorized"
            });
        }

        await Comment.deleteMany({ _id: { $in: comment.replies } });
        await Blog.findByIdAndUpdate(comment.blog._id, { $pull: { comments: id } });
        await Comment.findByIdAndDelete(id);

        return res.status(200).json({
            succes: true,
            message: "Comment deleted successfully"
        });


    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}

async function editComment(req, res) {
    try {
        const userId = req.user;
        const { id } = req.params; // comment id
        const { updateComment } = req.body;

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found",
            });
        }

        if (comment.user != userId) {
            return res.status(403).json({
                message: "You are not authorized"
            });
        }

        await Comment.findByIdAndUpdate(id, { comment: updateComment });

        return res.status(200).json({
            succes: true,
            message: "Comment updated successfully"
        });


    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}

async function likeComment(req, res) {
    try {
        const userId = req.user;
        const { id } = req.params;

        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment is not found",
            });
        }

        if (!comment.likes.includes(userId)) {
            await Comment.findByIdAndUpdate(id, { $push: { likes: userId } })
            return res.status(200).json({
                success: true,
                message: "Comment Liked successfully",
            })
        } else {
            await Comment.findByIdAndUpdate(id, { $pull: { likes: userId } })
            return res.status(200).json({
                success: true,
                message: "Comment Disliked successfully",
            })
        }

    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}

async function addNestedComment(req, res) {
    try {
        const userId = req.user;

        const { id: blogId, parentCommentId } = req.params;
        const { reply } = req.body;

        const comment = await Comment.findById(parentCommentId);
        const blog = await Blog.findById(blogId);

        if (!comment) {
            return res.status(404).json({
                message: "Parent comment is not found"
            })
        }

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found"
            })
        }

        const newReply = await Comment.create({
            blog: blogId,
            comment: reply,
            parentComment: parentCommentId,
            user: userId
        });

        await Comment.findByIdAndUpdate(parentCommentId, { $push: { replies: newReply._id } });

        return res.status(200).json({
            succes: true,
            message: "Reply added succesfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}


module.exports = {
    addComment, deleteComment, editComment, likeComment, addNestedComment
}