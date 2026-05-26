export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-brand-900 to-steel-900 text-slate-200 py-2 px-4 text-xs font-semibold tracking-wider text-center flex items-center justify-center gap-2 border-b border-brand-500/20">
      <span className="flex h-2 w-2 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      ISO ALIGNED DESIGN & CNC FABRICATION | 3,250 SQ. FT. INDUSTRIAL FACILITY IN MOSHI, PUNE
    </div>
  );
}
