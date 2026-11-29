import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

function HomePage() {
    const [blogs, setBlogs] = useState([]);

    async function fetchBlogs() {
        let res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/blogs`);
        setBlogs(res.data.blogs);
    }

    useEffect(() => {
        fetchBlogs();
    }, []);

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-white to-indigo-50 px-4 sm:px-6 lg:px-10 py-10 md:py-14 antialiased">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-indigo-200/40 rounded-full blur-3xl"></div>
            <div className="pointer-events-none absolute top-1/3 -right-40 w-[28rem] h-[28rem] bg-purple-200/40 rounded-full blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-40 left-1/4 w-[28rem] h-[28rem] bg-blue-200/30 rounded-full blur-3xl"></div>

            <div className="relative max-w-6xl mx-auto">
                {blogs.map((blog) => (
                    <Link
                        key={blog._id}
                        to={"/blog/" + blog.blogId}
                        className="block group mb-7 md:mb-9 rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300"
                    >
                        <div className="relative overflow-hidden bg-white/95 backdrop-blur-sm rounded-3xl border border-slate-200 border-l-4 border-l-indigo-500 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_14px_34px_-14px_rgba(79,70,229,0.18)] p-5 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10 group-hover:border-indigo-300 group-hover:border-l-purple-500 group-hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_26px_50px_-16px_rgba(79,70,229,0.35)] group-hover:-translate-y-1 transition-all duration-300">
                            <div className="flex-1 min-w-0 flex flex-col">
                                <div className="flex items-center gap-3 mb-5">
                                    <img
                                        src={null}
                                        alt=""
                                        className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-200 to-purple-200 object-cover ring-4 ring-indigo-50"
                                    />
                                    <p className="font-semibold text-slate-700 text-base">
                                        {blog.creater.name}
                                    </p>
                                </div>

                                <h2 className="font-serif text-3xl md:text-[2.5rem] font-bold text-slate-900 mb-4 tracking-tight leading-[1.1] group-hover:text-indigo-600 transition-colors duration-200">
                                    {blog.title}
                                </h2>

                                <h4 className="text-slate-600 leading-7 text-base md:text-lg font-normal mb-6 line-clamp-3">
                                    {blog.description}
                                </h4>

                                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500 border-t border-slate-200 pt-5">
                                    <p className="font-medium text-slate-500">
                                        {formatDate(blog.createdAt)}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full cursor-pointer hover:bg-indigo-100 hover:text-indigo-700 transition duration-200">
                                            <i className="fi fi-sr-thumbs-up text-lg leading-none text-indigo-600"></i>
                                            <p className="font-semibold text-slate-700">
                                                {blog.likes.length}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full cursor-pointer hover:bg-purple-50 hover:border-purple-100 hover:text-purple-700 transition duration-200">
                                            <i className="fi fi-sr-comment-alt text-lg leading-none text-slate-500 cursor-pointer hover:text-purple-600 transition duration-200"></i>
                                            <p className="font-semibold text-slate-700">
                                                {blog.comments.length}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="order-first md:order-last w-full md:w-80 lg:w-96 shrink-0 overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-200">
                                <img
                                    src={blog.image}
                                    alt=""
                                    className="w-full h-52 md:h-full md:min-h-[15rem] object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default HomePage;
