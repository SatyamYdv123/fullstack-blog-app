import { useState } from "react";

function Input({ type, placeholder, value, setUserData, field, icon }) {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="relative">
            <i className={"fi " + icon + " absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10"}></i>

            <input
                type={type != "password" ? type : showPassword ? "text" : "password"}
                value={value}
                placeholder={placeholder}
                className="w-full px-11 py-3.5 mb-4 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 hover:border-slate-300 transition-all duration-200"
                onChange={(e) => {
                    setUserData((prev) => ({
                        ...prev,
                        [field]: e.target.value
                    }));
                }}
            />

            {type == "password" && <i onClick={() => setShowPassword((prev) => !prev)} className={`fi ${showPassword ? "fi-rs-eye" : "fi-rs-crossed-eye"} absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg cursor-pointer hover:text-indigo-600 transition duration-200`}></i>}
        </div>
    );
}

export default Input;