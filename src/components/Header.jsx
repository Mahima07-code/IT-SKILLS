export default function Header() {
  return (
    <header className="bg-navy-900 text-white shadow-lg border-b border-navy-800 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-navy-950 font-bold text-xl shadow-md">
            <i className="fa-solid fa-graduation-cap" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg sm:text-xl tracking-tight leading-none">
              IT Skills<span className="text-amber-400">Institute</span>
            </h1>
            <p className="text-xs text-slate-300 mt-1 tracking-wide">Your Coding Companion</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-2 text-xs font-medium bg-navy-800/80 px-3.5 py-2 rounded-full border border-navy-700 text-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Online Admission Portal</span>
        </div>
      </div>
    </header>
  );
}
