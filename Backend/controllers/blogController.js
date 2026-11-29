const Blog = require("../models/blogSchema");
const User = require("../models/userSchema");
const { uploadImage, deleteImageFromCloudinary } = require("../utils/uploadImage");
const fs = require("fs");
const uniqid = require("uniqid");
const ShortUniqueId = require("short-unique-id");
const { randomUUID } = new ShortUniqueId({ length: 10 });

async function createBlog(req, res) {
    try {

        const creater = req.user;
        const { title, description, draft } = req.body;
        const { image, images } = req.files;
        const content = JSON.parse(req.body.content)

        if (!title) {
            return res.status(400).json({
                message: "Please fill title fields",
            });
        }

        if (!description) {
            return res.status(400).json({
                message: "Please fill description fields",
            });
        }

        if (!content) {
            return res.status(400).json({
                message: "Please add some content",
            });
        }

        // cloudinary
        let imageIndex = 0;
        for (let i = 0; i < content.blocks.length; i++) {
            const block = content.blocks[i];
            if (block.type === "image") {
                const { secure_url, public_id } = await uploadImage(`data:image/jpeg;base64,${images[imageIndex].buffer.toString("base64")}`);
                block.data.file = {
                    url: secure_url,
                    imageId: public_id
                }
                imageIndex++;
            }
        }

        const { secure_url, public_id } = await uploadImage(`data:image/jpeg;base64,${images[0].buffer.toString("base64")}`);

        const blogId = title.toLowerCase().split(" ").join("-") + "-" + randomUUID();

        const blog = await Blog.create({
            title,
            description,
            draft,
            creater,
            image: secure_url,
            imageId: public_id,
            blogId,
            content
        });

        await User.findByIdAndUpdate(creater, { $push: { blogs: blog._id } })

        return res.status(201).json({
            message: "Blog created succesfully",
            blog
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}


async function getBlogs(req, res) {
    try {
        const blogs = await Blog.find({ draft: false }).populate({
            path: "creater",
            select: "-password"
        }).populate({
            path: "likes",
            select: "email username"
        });

        return res.status(200).json({
            message: "Blogs fetched succesfully",
            blogs
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}


async function getBlog(req, res) {
    try {
        const { blogId } = req.params;

        const blog = await Blog.findOne({ blogId }).populate({
            path: "comments",
            populate: {
                path: "user",
                select: "name email"
            }
        }).populate({
            path: "creater",
            select: "name email"
        })

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found"
            });
        }

        return res.status(200).json({
            message: "Blog fetched succesfully",
            blog
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}


async function updateBlog(req, res) {
    try {
        const creater = req.user;
        const { id } = req.params;

        const { title, description, draft } = req.body;
        const content = JSON.parse(req.body.content);
        const existingImages = JSON.parse(req.body.existingImages);

        const blog = await Blog.findOne({ blogId: id });

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found",
            });
        }

        if (!(creater == blog.creater)) {
            return res.status(403).json({
                message: "You are not authorized for this action",
            });
        }

        let imagesToDelete = blog.content.blocks
            .filter((block) => block.type == "image")
            .filter((block) =>
                !existingImages.find(({ url }) => url == block.data.file.url)
            )
            .map((block) => block.data.file.imageId);

        // if(imagesToDelete.length>0){
        //     await Promise.all(
        //         imagesToDelete.map((id)=>deleteImageFromCloudinary(id))
        //     )
        // }

        if (req.files.images) {
            let imageIndex = 0;
            for (let i = 0; i < content.blocks.length; i++) {
                const block = content.blocks[i];
                if (block.type === "image" && block.data.file.image) {
                    const { secure_url, public_id } = await uploadImage(`data:image/jpeg;base64,${req.files.images[imageIndex].buffer.toString("base64")}`);
                    block.data.file = {
                        url: secure_url,
                        imageId: public_id
                    }
                    imageIndex++;
                }
            }
        }

        if (req.files.image) {
            await deleteImageFromCloudinary(blog.imageId);

            const { secure_url, public_id } = await uploadImage(`data:image/jpeg;base64,${req.files.image[0].buffer.toString("base64")}`);
            blog.image = secure_url;
            blog.imageId = public_id;
        }

        blog.title = title || blog.title;
        blog.description = description || blog.description;
        blog.draft = draft || blog.draft;
        blog.content=content || blog.content;

        await blog.save();

        return res.status(200).json({
            success: true,
            message: "Blog Updated successfully",
        })

    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}


async function deleteBlog(req, res) {
    try {
        const creater = req.user;  //user id
        const { id } = req.params; //blog id

        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found",
            });
        }

        if (creater != blog.creater) {
            return res.status(403).json({
                message: "You are not authorized for this action",
            });
        }

        await deleteImageFromCloudinary(blog.imageId);  // Delete the image from Cloudinary using the image ID

        await Blog.findByIdAndDelete(id);
        await User.findByIdAndUpdate(creater, { $pull: { blogs: id } })

        return res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
        })

    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}

async function likeBlog(req, res) {
    try {
        const creater = req.user;
        const { id } = req.params;

        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog is not found",
            });
        }

        if (!blog.likes.includes(creater)) {
            await Blog.findByIdAndUpdate(id, { $push: { likes: creater } })
            return res.status(200).json({
                success: true,
                message: "Blog Liked successfully",
                isLiked: true
            })
        } else {
            await Blog.findByIdAndUpdate(id, { $pull: { likes: creater } })
            return res.status(200).json({
                success: true,
                message: "Blog Disliked successfully",
                isLiked: false
            })
        }

    } catch (err) {
        return res.status(500).json({
            message: err.message,
        });
    }
}



module.exports = {
    createBlog, getBlogs, getBlog, updateBlog, deleteBlog, likeBlog
}
