import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Send } from "lucide-react";
import { Link } from "react-router-dom";
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

      <div className="w-full max-w-lg">

        {/* Logo */}

        <div className="flex items-center justify-center gap-3 mb-3">

    <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-3 rounded-2xl">

        <Send size={30} className="text-white"/>

    </div>

    <h1 className="text-5xl font-bold text-white">
        ReachFlow
    </h1>

</div>

        {/* Card */}

        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl p-10">

          <h2 className="text-3xl font-bold text-white">
            Welcome Back 👋
          </h2>

          <p className="text-slate-400 mt-2 mb-8">
            Login to continue your journey
          </p>

          <form className="space-y-6">

            {/* Email */}

            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>

              <div className="relative">

                <div className="absolute left-4 inset-y-0 flex items-center">
                  <Mail size={20} className="text-slate-500" />
                </div>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-14 rounded-xl bg-slate-950 border border-slate-700 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition"
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>

              <div className="relative">

                <div className="absolute left-4 inset-y-0 flex items-center">
                  <Lock size={20} className="text-slate-500" />
                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full h-14 rounded-xl bg-slate-950 border border-slate-700 pl-12 pr-12 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 inset-y-0 flex items-center text-slate-400 hover:text-white transition"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

            </div>

            {/* Remember */}

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-3 text-sm text-slate-400">

                <input
                  type="checkbox"
                  className="accent-indigo-600"
                />

                Remember me

              </label>

              <button
                type="button"
                className="text-indigo-400 hover:text-indigo-300 text-sm transition"
              >
                Forgot Password?
              </button>

            </div>

            {/* Button */}

            <button
              className="w-full h-14 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-lg hover:scale-[1.02] duration-300 shadow-lg shadow-indigo-700/20"
            >
              Login
            </button>

          </form>

          {/* Divider */}

          <div className="flex items-center gap-4 my-8">

            <div className="flex-1 h-px bg-slate-700"></div>

            <span className="text-slate-500 text-sm">
              OR
            </span>

            <div className="flex-1 h-px bg-slate-700"></div>

          </div>

          {/* Register */}

          <p className="text-center text-slate-400">

            Don't have an account?
<Link to={'/register'}>
            <button className="text-indigo-400 hover:text-indigo-300 ml-2 font-medium">
              Register
            </button>
          </Link>

          </p>

        </div>

      </div>

    </div>
  );
}