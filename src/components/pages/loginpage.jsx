
import loginImage from "../../assets/images/Login.svg"
import Logo from "../../assets/images/Logo.webp";
export default function Loginpage() {
    return (

        <div className="w-full bg-white rounded-[36px] shadow-sm p-8 sm:p-10 flex items-center justify-around  ">
            {/* Card container */}
            <div className=" ">
                <img src={loginImage} alt="loginImage" className="justify-center items-center" />
            </div>

            <div className="flex flex-col items-center">
                {/* Brand / Logo */}
                <div className="flex items-center gap-2.5 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#f96b27] flex items-center justify-center text-white shadow-sm">
                        {/* Cart & initial icon */}
                        <img src={Logo} className="w-5 h-5 fill-current" alt="logo" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-neutral-900">
                        D Meals
                    </span>
                </div>

                {/* Heading */}
                <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight text-center">
                    Welcome Back
                </h1>
                <p className="text-sm text-neutral-400 mt-1.5 mb-8 text-center font-normal">
                    Please login to your account
                </p>

                {/* Form */}
                <form className="w-full space-y-4">
                    {/* Email input */}
                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            required
                            className="w-full bg-[#f4f6f8] text-neutral-800 placeholder-neutral-400 text-sm rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#f96b27]/30 transition"
                        />
                    </div>

                    {/* Password input */}
                    <div className="relative">
                        <input

                            name="password"

                            placeholder="Password"
                            required
                            className="w-full bg-[#f4f6f8] text-neutral-800 placeholder-neutral-400 text-sm rounded-2xl px-5 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-[#f96b27]/30 transition"
                        />
                        <button
                            type="button"

                            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 focus:outline-none">

                        </button>
                    </div>

                    {/* Forgot Password Link */}
                    <div className="flex justify-end pt-1">
                        <a
                            href="#forgot-password"
                            className="text-xs text-neutral-400 hover:text-neutral-600 transition"
                        >
                            Forgot password?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#f96b27] hover:bg-[#e85f1c] text-white font-medium text-base rounded-2xl py-3.5 shadow-sm transition active:scale-[0.99] mt-2"
                    >
                        Login
                    </button>
                </form>

                {/* Divider */}
                <div className="relative w-full flex items-center justify-center my-6">
                    <div className="border-t border-neutral-200 w-full" />
                    <span className="bg-white px-3 text-xs text-neutral-400 absolute">
                        Or Login with
                    </span>
                </div>

                {/* Social Buttons */}
                <div className="w-full grid grid-cols-2 gap-3.5">
                    {/* Google Button */}
                    <button
                        type="button"
                        className="flex items-center justify-center gap-2.5 py-3 px-4 border border-neutral-200/90 rounded-2xl text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition"
                    >
                        {/* Google G SVG */}
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path
                                fill="#4285F4"
                                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.33 24 12 24z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.97 0 12s.46 3.84 1.26 5.42l4.02-3.15z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                            />
                        </svg>
                        Google
                    </button>

                    {/* Facebook Button */}
                    <button
                        type="button"
                        className="flex items-center justify-center gap-2.5 py-3 px-4 border border-neutral-200/90 rounded-2xl text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition"
                    >
                        {/* Facebook F SVG */}
                        <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        Facebook
                    </button>
                </div>

                {/* Footer Link */}
                <p className="mt-8 text-xs text-neutral-400">
                    Don't have an account?{" "}
                    <a
                        href="#signup"
                        className="text-[#f96b27] hover:underline font-semibold"
                    >
                        Signup
                    </a>
                </p>
            </div>
        </div>



    );
};
