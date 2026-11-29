import axios from "axios";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import NestedList from "@editorjs/nested-list";
import CodeTool from "@editorjs/code";
import Marker from "@editorjs/marker";
import Underline from "@editorjs/underline";
import Embed from "@editorjs/embed";
import RawTool from "@editorjs/raw";
import TextVariantTune from "@editorjs/text-variant-tune";
import ImageTool from "@editorjs/image";
import { setIsOpen } from "../utils/commentSlice";
import { removeSelectedBlog } from "../utils/selectedBlogSlice";

function AddBlog() {
    const { id } = useParams();
    const editorjsRef = useRef(null);

    const formData = new FormData();

    const { token } = useSelector((slice) => slice.user);
    const { title, description, image, content } = useSelector(
        (slice) => slice.selectedBlog,
    );

    const [blogData, setBlogData] = useState({
        title: "",
        description: "",
        image: null,
        content: "",
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();

    async function handlePostBlog() {
        formData.append("title", blogData.title);
        formData.append("description", blogData.description);
        formData.append("image", blogData.image);
        formData.append("content", JSON.stringify(blogData.content));

        blogData.content.blocks.forEach((block) => {
            if (block.type == "image") {
                formData.append("images", block.data.file.image);
            }
        });

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/blogs`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            toast.success(res.data.message);
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    }

    async function handleUpdateBlog() {
        const formData = new FormData();
        formData.append("title", blogData.title);
        formData.append("description", blogData.description);
        formData.append("image", blogData.image);
        formData.append("content", JSON.stringify(blogData.content));

        let existingImages = [];
        blogData.content.blocks.forEach((block) => {
            if (block.type == "image") {
                if (block.data.file.image) {
                    formData.append("images", block.data.file.image);
                } else {
                    existingImages.push({
                        url: block.data.file.url,
                        imageId: block.data.file.imageId,
                    });
                }
            }
        });

        formData.append("existingImages", JSON.stringify(existingImages));

        try {
            const res = await axios.patch(
                `${import.meta.env.VITE_BACKEND_URL}/blogs/` + id,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            toast.success(res.data.message);
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    }

    function fetchBlogById() {
        setBlogData({
            title: title,
            description: description,
            image: image,
            content: content,
        });
    }

    function initializeEditorjs() {
        editorjsRef.current = new EditorJS({
            holder: "editorjs",
            placeholder: "Write something...",
            data: content,
            tools: {
                header: {
                    class: Header,
                    inlineToolbar: true,
                    config: {
                        placeholder: "Enter a header",
                        levels: [2, 3, 4],
                        default: 3,
                    },
                },
                list: {
                    class: NestedList,
                    config: {},
                    inlineToolbar: true,
                },
                code: {
                    class: CodeTool,
                },
                marker: {
                    class: Marker,
                },
                underline: {
                    class: Underline,
                },
                embed: {
                    class: Embed,
                },
                raw: {
                    class: RawTool,
                },
                textVariant: TextVariantTune,
                image: {
                    class: ImageTool,
                    config: {
                        uploader: {
                            uploadByFile: async (image) => {
                                return {
                                    success: 1,
                                    file: {
                                        url: URL.createObjectURL(image),
                                        image,
                                    },
                                };
                            },
                        },
                    },
                },
            },
            tunes: ["textVariant"],
            onChange: async () => {
                let data = await editorjsRef.current.save();
                setBlogData((blogData) => ({ ...blogData, content: data }));
            },
        });
    }

    useEffect(() => {
        if (id) {
            fetchBlogById();
        }
    }, [id]);

    useEffect(() => {
        if (editorjsRef.current === null) {
            initializeEditorjs();
        }

        return () => {
            editorjsRef.current = null;
            dispatch(setIsOpen(false));
            if (
                window.location.pathname !== `/edit/${id}` &&
                window.location.pathname !== `/blog/${id}`
            ) {
                dispatch(removeSelectedBlog());
            }
        };
    }, []);

    return token == null ? (
        <Navigate to={"/signin"} />
    ) : (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-50 text-slate-900 antialiased">
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-indigo-600 via-purple-500 to-blue-500"></div>

            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 md:py-14">
                {/* Page Header */}
                <header className="mb-10 md:mb-12 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 text-sm font-semibold">
                        <i className="fi fi-rr-edit text-sm"></i>
                        {id ? "Edit your story" : "Create something amazing"}
                    </div>

                    <h1 className="font-serif text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-[1.05]">
                        {id ? "Edit Your Blog" : "Create Your Blog"}
                    </h1>

                    <p className="mt-4 text-slate-600 text-base md:text-lg leading-7">
                        Turn your ideas into meaningful stories and share them with the
                        BlogSphere community.
                    </p>
                </header>

                {/* Main Content */}
                <div className="grid lg:grid-cols-[250px_minmax(0,1fr)] gap-8 xl:gap-12 items-start">
                    {/* Left Information Panel */}
                    <aside className="hidden lg:block lg:sticky lg:top-8">
                        <div className="border-l-2 border-indigo-600 pl-5">
                            <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center mb-4">
                                <i className="fi fi-rr-edit text-lg"></i>
                            </div>

                            <h2 className="font-serif text-xl font-bold text-slate-900">
                                Tell your story
                            </h2>

                            <p className="text-sm text-slate-600 leading-6 mt-2">
                                Great stories start with a simple idea. Write, edit and publish
                                your thoughts with the world.
                            </p>

                            <div className="border-t border-slate-300 my-6"></div>

                            <h3 className="text-sm font-semibold text-slate-900 mb-4">
                                Writing Tips
                            </h3>

                            <div className="space-y-4">
                                <div className="flex gap-3 items-start">
                                    <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <i className="fi fi-rr-check text-[10px]"></i>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-5">
                                        Choose a clear and attractive title.
                                    </p>
                                </div>

                                <div className="flex gap-3 items-start">
                                    <div className="w-6 h-6 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <i className="fi fi-rr-check text-[10px]"></i>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-5">
                                        Add images to make your story engaging.
                                    </p>
                                </div>

                                <div className="flex gap-3 items-start">
                                    <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <i className="fi fi-rr-check text-[10px]"></i>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-5">
                                        Use headings to organize your content.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg">
                                <p className="text-xs text-indigo-100 font-medium mb-1">
                                    BlogSphere
                                </p>
                                <p className="font-serif text-base font-semibold leading-6">
                                    Share ideas. Discover stories. Inspire others.
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Blog Form */}
                    <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)]">
                        {/* Form Heading */}
                        <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
                            <div>
                                <p className="text-sm font-medium text-indigo-700 mb-1">
                                    Blog Details
                                </p>

                                <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900">
                                    {id ? "Update your story" : "Start writing"}
                                </h2>

                                <p className="text-sm text-slate-500 mt-1.5">
                                    Fill in the details below and make your story stand out.
                                </p>
                            </div>

                            <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-full bg-indigo-50 text-indigo-600 items-center justify-center border border-indigo-100">
                                <i className="fi fi-rr-document text-xl"></i>
                            </div>
                        </div>

                        <div>
                            <h2 className="block text-sm font-semibold text-slate-900 mb-2">
                                Title
                            </h2>

                            <input
                                type="text"
                                placeholder="title"
                                className="w-full px-4 py-3.5 border border-slate-300 rounded-lg outline-none bg-white font-serif text-xl text-slate-900 placeholder:text-slate-400 placeholder:font-sans placeholder:text-base hover:border-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition-colors duration-150"
                                onChange={(e) =>
                                    setBlogData({ ...blogData, title: e.target.value })
                                }
                                value={blogData.title}
                            />
                        </div>

                        <div className="mt-6">
                            <h2 className="block text-sm font-semibold text-slate-900 mb-2">
                                Description
                            </h2>

                            <textarea
                                type="text"
                                placeholder="description"
                                className="w-full px-4 py-3.5 border border-slate-300 rounded-lg outline-none bg-white text-slate-800 leading-6 placeholder:text-slate-400 hover:border-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition-colors duration-150 resize-none h-[110px]"
                                onChange={(e) =>
                                    setBlogData({ ...blogData, description: e.target.value })
                                }
                                value={blogData.description}
                            />
                        </div>

                        <div className="mt-6">
                            <h2 className="block text-sm font-semibold text-slate-900 mb-2">
                                Image
                            </h2>

                            <label htmlFor="image" className="block cursor-pointer group">
                                {blogData.image ? (
                                    <img
                                        src={
                                            typeof blogData.image == "string"
                                                ? blogData.image
                                                : URL.createObjectURL(blogData.image)
                                        }
                                        alt=""
                                        className="w-full aspect-video object-cover rounded-xl border border-slate-200 group-hover:opacity-90 transition-opacity duration-200"
                                    />
                                ) : (
                                    <div className="aspect-video bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:bg-indigo-50/60 hover:border-indigo-400 hover:text-indigo-700 transition-colors duration-200">
                                        <div className="w-12 h-12 rounded-full bg-white border border-slate-200 text-indigo-600 flex items-center justify-center mb-3">
                                            <i className="fi fi-rr-picture text-xl"></i>
                                        </div>

                                        <span className="font-semibold text-slate-800">
                                            Select Cover Image
                                        </span>

                                        <span className="text-xs text-slate-500 mt-1">
                                            PNG, JPG or JPEG
                                        </span>
                                    </div>
                                )}
                            </label>

                            <input
                                className="hidden"
                                id="image"
                                type="file"
                                accept=".png,.jpeg,.jpg"
                                placeholder="image"
                                onChange={(e) =>
                                    setBlogData({ ...blogData, image: e.target.files[0] })
                                }
                            />
                        </div>

                        <div className="mt-8">
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="block text-sm font-semibold text-slate-900">
                                    Content
                                </h2>

                                <span className="text-xs text-slate-500">Write freely ✨</span>
                            </div>

                            <div
                                id="editorjs"
                                className="min-h-[380px] bg-white border border-slate-300 rounded-lg pl-16 pr-5 sm:pr-8 py-6 text-slate-800 hover:border-slate-400 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/15 transition-colors duration-150 [&_.ce-paragraph]:text-[17px] [&_.ce-paragraph]:leading-8 [&_.ce-block__content]:max-w-none [&_.ce-toolbar__content]:max-w-none [&_.cdx-block]:max-w-none [&_.ce-header]:font-serif [&_.ce-header]:text-slate-900"
                            ></div>
                        </div>

                        <button
                            onClick={id ? handleUpdateBlog : handlePostBlog}
                            className="w-full mt-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg font-semibold shadow-lg shadow-indigo-200 hover:from-indigo-700 hover:to-indigo-800 hover:shadow-xl hover:shadow-indigo-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 active:scale-[0.98] transition-all duration-200"
                        >
                            <span className="flex items-center justify-center gap-2">
                                <i
                                    className={
                                        id
                                            ? "fi fi-rr-refresh text-sm"
                                            : "fi fi-rr-paper-plane text-sm"
                                    }
                                ></i>
                                {id ? "Update Blog" : "Publish Blog"}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Bottom Text */}
                <div className="mt-10 pt-6 border-t border-slate-200 max-w-2xl">
                    <p className="text-sm text-slate-500">
                        Your words have the power to inspire someone today.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AddBlog;
