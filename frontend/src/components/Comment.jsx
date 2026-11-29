import { useDispatch, useSelector } from "react-redux";
import { setIsOpen } from "../utils/commentSlice";
import { useState } from "react";
import axios from "axios";
import { setComments, setCommentLikes } from "../utils/selectedBlogSlice";
import { formatDate } from "../utils/formatDate";
import toast from "react-hot-toast";

function Comment() {
    const dispatch = useDispatch();
    const [comment, setComment] = useState("");

    const { _id: blogId, comments } = useSelector((state) => state.selectedBlog);
    const { token, id: userId } = useSelector((state) => state.user);

    async function handleComment() {
        try {
            let res = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/blogs/comment/${blogId}`,
                { comment },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            dispatch(setComments(res.data.newComment));
            setComment("");
        } catch (err) {
            console.log(err);
        }
    }

    async function handleCommentLike(commentId) {
        try {
            let res = await axios.patch(
                `${import.meta.env.VITE_BACKEND_URL}/blogs/like-comment/${commentId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            toast.success(res.data.message);
            console.log(res);
            dispatch(setCommentLikes({ commentId, userId }));
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div className="bg-slate-50 h-screen fixed top-0 right-0 w-[300px] border-l border-slate-200 shadow-2xl z-50 p-5 overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    Comments ({comments?.length || 0})
                </h1>

                <i
                    onClick={() => dispatch(setIsOpen(false))}
                    className="fi fi-br-cross text-slate-400 hover:text-red-500 text-sm mt-1 cursor-pointer transition-all duration-200 hover:rotate-90"
                ></i>
            </div>

            <div className="my-5">
                <textarea
                    type="text"
                    placeholder="Write a comment..."
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none text-sm text-slate-700 placeholder:text-slate-400 shadow-sm focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 transition-all duration-200 resize-none h-[120px]"
                    onChange={(e) => setComment(e.target.value)}
                />

                <button
                    onClick={handleComment}
                    className="mt-3 w-full px-4 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md shadow-indigo-100 hover:bg-indigo-700 hover:shadow-lg active:scale-[0.98] transition-all duration-200"
                >
                    Add Comment
                </button>
            </div>

            <div className="mt-5">
                {comments.map((comment) => (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl overflow-hidden bg-indigo-50 border border-indigo-100 shadow-sm shrink-0">
                                        <img
                                            src={`https://api.dicebear.com/10.x/initials/svg?seed=${comment.user.name}`}
                                            alt=""
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800 leading-tight">
                                            {comment.user.name}
                                        </p>

                                        <p className="text-[11px] text-slate-400 mt-1">
                                            {formatDate(comment.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <i className="fi fi-bs-menu-dots text-slate-300 hover:text-slate-600 cursor-pointer text-sm transition-colors duration-200"></i>
                        </div>

                        <p className="text-sm text-slate-600 leading-6 mt-5 break-words">
                            {comment.comment}
                        </p>

                        <div className="flex items-center justify-between w-full mt-5">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-full cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-all duration-200">
                                    {comment.likes.includes(userId) ? (
                                        <i
                                            onClick={() => handleCommentLike(comment._id)}
                                            className="fi fi-sr-thumbs-up text-sm text-indigo-600"
                                        ></i>
                                    ) : (
                                        <i
                                            onClick={() => handleCommentLike(comment._id)}
                                            className="fi fi-rr-social-network text-sm text-slate-500 hover:text-indigo-600"
                                        ></i>
                                    )}

                                    <p className="text-xs font-semibold text-slate-600">
                                        {comment.likes.length}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1.5 px-2.5 py-2 text-slate-500">
                                    <i className="fi fi-sr-comment-alt text-sm"></i>

                                    <p className="text-xs font-semibold">5</p>
                                </div>
                            </div>

                            <p className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 cursor-pointer transition-colors duration-200">
                                reply
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Comment;
