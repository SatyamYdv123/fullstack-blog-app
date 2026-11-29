import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../utils/userSlice";
import Input from "../components/Input";

function AuthForm({ type }) {
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function handleAuthForm(e) {
        e.preventDefault();
        try {
            const res = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/${type}`,
                userData,
            );
            dispatch(login(res.data.user));
            toast.success(res.data.message);
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
            console.log(err);
        } finally {
            setUserData({
                name: "",
                email: "",
                password: "",
            });
        }
    }

    return (
        <div>
            <div className="h-[calc(100vh-70px)] bg-gradient-to-br from-slate-100 via-white to-indigo-50 flex items-center justify-center px-4 overflow-hidden relative">
                {/* Background Decorative Circles */}
                <div className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl"></div>

                <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-8 relative z-10">
                    {/* Left Content */}
                    <div className="hidden md:block md:w-1/2 px-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-sm font-semibold mb-4">
                            <i className="fi fi-rr-sparkles"></i>
                            Welcome to BlogSphere
                        </div>

                        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-800 leading-tight mb-4">
                            Share your
                            <span className="text-indigo-600"> ideas.</span>
                            <br />
                            Inspire the world.
                        </h1>

                        <p className="text-base text-slate-500 leading-7 max-w-lg mb-5">
                            BlogSphere is a place where writers, readers and curious minds
                            come together to share stories, learn new things and discover
                            fresh ideas.
                        </p>

                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                                    <i className="fi fi-rr-edit"></i>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-700">
                                        Write & Share
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Turn your thoughts into meaningful stories.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                                    <i className="fi fi-rr-book-open-cover"></i>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-700">
                                        Discover Stories
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Explore ideas from different perspectives.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                                    <i className="fi fi-rr-users"></i>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-700">
                                        Connect & Grow
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Be part of a growing community of creators.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Auth Section */}
                    <div className="w-full md:w-1/2 max-w-md">
                        <div className="text-center mb-4">
                            <div className="inline-flex w-12 h-12 items-center justify-center bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200 mb-2">
                                <i className="fi fi-rr-feather text-white text-xl"></i>
                            </div>

                            <h1 className="text-3xl font-extrabold text-slate-800">
                                {type === "signin" ? "Welcome Back!" : "Join BlogSphere"}
                            </h1>

                            <p className="text-slate-500 mt-1 text-sm">
                                {type === "signin"
                                    ? "Sign in and continue exploring amazing stories."
                                    : "Create an account and start sharing your ideas."}
                            </p>
                        </div>

                        <form
                            onSubmit={handleAuthForm}
                            className="w-full bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200"
                        >
                            {type === "signup" && (
                                <Input
                                    type={"text"}
                                    placeholder={"Enter your name"}
                                    setUserData={setUserData}
                                    field={"name"}
                                    value={userData.name}
                                    icon={"fi-br-user"}
                                />
                            )}

                            <Input
                                type={"email"}
                                placeholder={"Enter your email"}
                                setUserData={setUserData}
                                field={"email"}
                                value={userData.email}
                                icon={"fi-rr-at"}
                            />

                            <Input
                                type={"password"}
                                placeholder={"Enter your password"}
                                setUserData={setUserData}
                                field={"password"}
                                value={userData.password}
                                icon={"fi-rr-lock"}
                            />

                            <button
                                type="submit"
                                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-[0.98] transition-all duration-200"
                            >
                                {type === "signin" ? "Login" : "Register"}
                            </button>

                            <div className="flex items-center gap-3 my-4">
                                <div className="h-px bg-slate-200 flex-1"></div>

                                <span className="text-xs text-slate-400">BLOGSPHERE</span>

                                <div className="h-px bg-slate-200 flex-1"></div>
                            </div>

                            <p className="text-center text-xs text-slate-400">
                                Write. Read. Connect. Inspire.
                            </p>
                        </form>

                        {type === "signin" ? (
                            <p className="mt-3 text-center text-sm text-slate-500">
                                Don't have an account?{" "}
                                <Link
                                    to="/signup"
                                    className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
                                >
                                    Sign up
                                </Link>
                            </p>
                        ) : (
                            <p className="mt-3 text-center text-sm text-slate-500">
                                Already have an account?{" "}
                                <Link
                                    to="/signin"
                                    className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
                                >
                                    Sign in
                                </Link>
                            </p>
                        )}

                        <p className="text-center text-xs text-slate-400 mt-3">
                            © 2026 BlogSphere · Your space for ideas and stories
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuthForm;
