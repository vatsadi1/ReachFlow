export default function AuthCard({ children }) {
  return (
    <div className="w-full rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
      {children}
    </div>
  );
}