import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Box } from 'lucide-react';

export default function HeroSection() {
  const toolAngleRef = useRef(0);
  const [coords, setCoords] = useState({ x: '1250.00', y: '600.00' });
  const [toolTransform, setToolTransform] = useState('translate(200, 200)');

  useEffect(() => {
    let frameId;
    const animate = () => {
      toolAngleRef.current += 0.015;
      const radius = 60;
      const targetX = 200 + Math.cos(toolAngleRef.current) * radius * 1.5;
      const targetY = 220 + Math.sin(toolAngleRef.current * 1.8) * radius * 0.8;
      setToolTransform(`translate(${targetX}, ${targetY})`);
      setCoords({
        x: (targetX * 3.5).toFixed(2),
        y: (targetY * 3.5).toFixed(2),
      });
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="relative pt-12 pb-24 lg:pt-16 lg:pb-32 overflow-hidden border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
            <span className="flex h-2 w-2 rounded-full bg-brand-500" />
            Now Anchored In Moshi Auto Hub, Pune
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-950 dark:text-white">
            Precision Mechanical <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-blue-400">
              Design & Tooling
            </span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Uncompromised structural engineering from concept to functional delivery. Specializing in highly
            durable jigs, welding fixtures, heavy press tool dies, and gravity die molds within our dynamic 3,250
            sq. ft. modern facility.
          </p>

          <div className="grid grid-cols-3 gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 backdrop-blur max-w-lg">
            <div className="text-center sm:text-left">
              <div className="font-tech text-2xl font-bold text-brand-500">5µm</div>
              <div className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wider uppercase">
                Boring Precision
              </div>
            </div>
            <div className="border-x border-slate-200 dark:border-slate-800 text-center sm:text-left sm:px-4">
              <div className="font-tech text-2xl font-bold text-brand-500">3250 ft²</div>
              <div className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wider uppercase">
                Plant Facility
              </div>
            </div>
            <div className="text-center sm:text-left sm:pl-4">
              <div className="font-tech text-2xl font-bold text-brand-500">ATC & 4D</div>
              <div className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wider uppercase">
                Active VMC Tech
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#simulator"
              className="flex items-center gap-2 bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-6 py-3.5 rounded-lg font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow-lg"
            >
              <Box className="w-5 h-5" /> Test Your Workpiece
            </a>
            <a
              href="#services"
              className="flex items-center gap-2 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 px-6 py-3.5 rounded-lg font-bold transition"
            >
              Explore Shop Services <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="absolute inset-0 bg-brand-500/10 rounded-full blur-3xl filter -z-10" />
          <div className="relative w-full max-w-[420px] aspect-square rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                ACTIVE FEED SIMULATOR
              </div>
              <div className="text-brand-500">
                X: {coords.x} | Y: {coords.y}
              </div>
            </div>

            <svg
              viewBox="0 0 400 400"
              className="w-full h-auto bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner"
            >
              <path
                d="M 0,100 L 400,100 M 0,200 L 400,200 M 0,300 L 400,300 M 100,0 L 100,400 M 200,0 L 200,400 M 300,0 L 300,400"
                stroke="rgba(148, 163, 184, 0.1)"
                strokeWidth="1"
              />
              <path
                d="M 120,120 L 280,120 A 40,40 0 0,1 320,160 L 320,280 C 320,310 290,320 280,320 L 120,320 A 20,20 0 0,1 100,300 L 100,140 A 20,20 0 0,1 120,120 Z"
                fill="rgba(59, 130, 246, 0.08)"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="4,4"
              />
              <circle cx="120" cy="140" r="10" fill="none" stroke="#64748b" strokeWidth="2" />
              <circle cx="280" cy="140" r="10" fill="none" stroke="#64748b" strokeWidth="2" />
              <circle cx="280" cy="300" r="10" fill="none" stroke="#64748b" strokeWidth="2" />
              <circle cx="120" cy="300" r="10" fill="none" stroke="#64748b" strokeWidth="2" />
              <g className="transition-all duration-300" transform={toolTransform}>
                <line x1="0" y1="0" x2="-50" y2="-50" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="2,2" className="animate-pulse" />
                <circle cx="0" cy="0" r="24" fill="rgba(244, 63, 94, 0.15)" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
                <circle cx="0" cy="0" r="8" fill="#e11d48" className="animate-ping" />
                <circle cx="0" cy="0" r="5" fill="#f43f5e" />
                <path d="M -12,-12 L 12,12 M -12,12 L 12,-12" stroke="#f43f5e" strokeWidth="2" />
              </g>
              <path
                d="M 120,120 L 280,120 L 280,180 L 120,180 L 120,240 L 280,240 L 280,300 L 120,300"
                fill="none"
                stroke="rgba(56, 189, 248, 0.4)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-mono text-slate-500">
              <div className="p-2 border border-slate-200 dark:border-slate-800 rounded bg-slate-50 dark:bg-slate-950">
                Feed: <span className="text-brand-500 font-bold">1200 mm/min</span>
              </div>
              <div className="p-2 border border-slate-200 dark:border-slate-800 rounded bg-slate-50 dark:bg-slate-950">
                Coolant: <span className="text-emerald-500 font-bold">FLOOD - ON</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
