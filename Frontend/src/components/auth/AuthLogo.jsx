import { SendHorizontal } from "lucide-react";

export default function AuthLogo() {
  return (
    <div className="flex flex-col items-center space-y-5">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/20">

        <SendHorizontal className="h-8 w-8 text-white" />

      </div>

      <div className="text-center">

        <h1 className="text-4xl font-bold tracking-tight text-white">
          ReachFlow
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Cold Email Automation Platform
        </p>

      </div>

    </div>
  );
}