import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function OAuthButtons() {
  return (
    <div className="space-y-3">

      <button
        className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900 text-white transition hover:border-slate-500"
      >
        <FcGoogle size={22} />
        Continue with Google
      </button>

      <button
        className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900 text-white transition hover:border-slate-500"
      >
        <FaGithub size={20} />
        Continue with GitHub
      </button>

    </div>
  );
}