export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="flex flex-col items-center gap-2">
          <span className="font-tech text-2xl font-black text-white tracking-widest leading-none">
            PRO-TECH SOLUTIONS
          </span>
          <span className="text-xs text-brand-500 font-bold tracking-[0.2em] uppercase">
            Moshi Auto Hub, Pune
          </span>
        </div>
        <p className="text-xs max-w-md mx-auto text-slate-500 leading-relaxed">
          Dedicated high-precision welding fixtures, casting assembly structures, sheet metal tool dies,
          and CNC-VMC machining loops.
        </p>
        <div className="text-[10px] text-slate-600">
          &copy; 2026 PRO-TECH SOLUTIONS. All Rights Reserved. ISO Compliant Quality Standards.
        </div>
      </div>
    </footer>
  );
}
