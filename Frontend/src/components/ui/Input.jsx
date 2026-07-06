export default function Input({
  label,
  icon,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-medium text-slate-300">
          {label}
        </label>
      )}

      <div className="relative">

        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </div>
        )}

        <input
          className={`w-full h-12 rounded-xl border border-slate-700 bg-slate-950 px-4 ${
            icon ? "pl-12" : ""
          } text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none transition ${className}`}
          {...props}
        />

      </div>

    </div>
  );
}