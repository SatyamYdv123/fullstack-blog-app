import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link, useLocation } from "react-router-dom"
import { addSelectedBlog, removeSelectedBlog, changeLikes } from "../utils/selectedBlogSlice";
import Comment from "../components/Comment";
import { setIsOpen } from "../utils/commentSlice";

function BlogPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const location = useLocation();

    const { token, email, id: userId } = useSelector((state) => state.user);
    const { likes, comments, content } = useSelector((state) => state.selectedBlog);
    const { isOpen } = useSelector((state) => state.comment);
    const [blogData, setBlogData] = useState(null);
    const [isLike, setIsLike] = useState(false);

    async function fetchBlogById() {
        try {
            let { data: { blog } } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/blogs/${id}`);
            setBlogData(blog);
            if (blog.likes.includes(userId)) {
                setIsLike(true);
            }
            dispatch(addSelectedBlog(blog));
        } catch (err) {
            toast.error(err.message);
        }
    }

    async function handleLike() {
        if (token) {
            setIsLike((prev) => !prev);
            let res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/blogs/like/${blogData._id}`, {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            dispatch(changeLikes(userId));
            toast.success(res.data.message);
        }
        else {
            return toast.error("Please signin for like this blog")
        }
    }

    useEffect(() => {
        fetchBlogById();
        return () => {
            dispatch(setIsOpen(false));
            if (window.location.pathname !== `/edit/${id}` && window.location.pathname !== `/blog/${id}`) {
                dispatch(removeSelectedBlog());
            }
        }
    }, [id])

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-50 px-4 py-10">

            {
                blogData ?
                    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl shadow-slate-300/40 border border-slate-200 p-6 md:p-10">

                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 leading-tight tracking-tight">{blogData.title}</h1>

                        <h2 className="text-lg font-semibold text-indigo-600 mb-8 flex items-center gap-2">
                            {blogData.creater.name}
                        </h2>

                        <img
                            src={blogData.image}
                            alt=""
                            width="400px"
                            className="w-full max-h-[500px] object-cover rounded-2xl shadow-lg border border-slate-200"
                        />

                        {
                            token && email === blogData.creater.email && <Link to={"/edit/" + blogData.blogId}>
                                <button className="mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                                    Edit
                                </button>
                            </Link>
                        }

                        <div className="flex items-center gap-4 mb-4 mt-7">

                            <div className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-full cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all duration-200 shadow-sm">
                                {
                                    isLike ? (
                                        <i onClick={handleLike} className="fi fi-sr-thumbs-up text-xl text-indigo-600 cursor-pointer"></i>
                                    ) : (
                                        <i onClick={handleLike} className="fi fi-rr-social-network text-xl text-slate-500 cursor-pointer hover:text-indigo-600"></i>
                                    )
                                }

                                <p className="font-semibold text-slate-700">{likes.length}</p>
                            </div>

                            <div className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-full cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all duration-200 shadow-sm">

                                <i
                                    onClick={() => dispatch(setIsOpen())}
                                    className="fi fi-sr-comment-alt text-xl text-slate-500 cursor-pointer hover:text-indigo-600 transition duration-200"
                                ></i>

                                <p className="font-semibold text-slate-700">{comments.length}</p>

                            </div>

                        </div>

                        <div className="prose prose-slate max-w-none mt-10">

                            {
                                content.blocks.map((block) => {

                                    if (block.type == "header") {

                                        if (block.data.level == 2) {
                                            return (
                                                <h2
                                                    className="text-3xl md:text-4xl font-bold text-slate-900 mt-12 mb-5 leading-tight border-l-4 border-indigo-500 pl-5 tracking-tight"
                                                    dangerouslySetInnerHTML={{ __html: block.data.text }}
                                                ></h2>
                                            )
                                        }

                                        else if (block.data.level == 3) {
                                            return (
                                                <h3
                                                    className="text-2xl md:text-3xl font-bold text-slate-800 mt-10 mb-4 leading-tight tracking-tight"
                                                    dangerouslySetInnerHTML={{ __html: block.data.text }}
                                                ></h3>
                                            )
                                        }

                                        else if (block.data.level == 4) {
                                            return (
                                                <h4
                                                    className="text-xl md:text-2xl font-semibold text-slate-800 mt-8 mb-4 leading-tight"
                                                    dangerouslySetInnerHTML={{ __html: block.data.text }}
                                                ></h4>
                                            )
                                        }
                                    }

                                    else if (block.type == "paragraph") {
                                        return (
                                            <p
                                                className="text-base md:text-lg text-slate-600 leading-8 mb-6 tracking-wide"
                                                dangerouslySetInnerHTML={{ __html: block.data.text }}
                                            ></p>
                                        )
                                    }

                                    else if (block.type == "image") {
                                        return (
                                            <div className="my-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-lg">

                                                <img
                                                    src={block.data.file.url}
                                                    alt=""
                                                    className="w-full max-h-[550px] object-cover hover:scale-[1.01] transition-transform duration-500"
                                                />

                                                <p className="text-center text-sm text-slate-500 italic px-5 py-4 bg-slate-50">
                                                    {block.data.caption}
                                                </p>

                                            </div>
                                        )
                                    }
                                })
                            }

                        </div>

                    </div>
                    : <h1 className="text-center text-2xl font-semibold text-slate-500 pt-20">
                        Loading....
                    </h1>
            }

            {
                isOpen && <Comment />
            }

        </div>
    )
}

export default BlogPage;