import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw, Sliders } from 'lucide-react';
import { simulatorMachines } from '../data/machines';
import { drawScaledComparison } from '../lib/machineCanvas';

const DEFAULT = { x: 750, y: 450, z: 350 };

function MachineCard({ machine, dimensions }) {
  const { limits } = machine;
  const fits =
    dimensions.x <= limits.x && dimensions.y <= limits.y && dimensions.z <= limits.z;

  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg border text-sm ${
        fits
          ? 'border-emerald-500/20 bg-emerald-500/5'
          : 'border-rose-500/20 bg-rose-500/5'
      }`}
    >
      <div className="flex flex-col">
        <span className="font-bold text-slate-900 dark:text-white">{machine.name}</span>
        <span className="text-xs text-slate-500">{machine.limitLabel}</span>
      </div>
      <span
        className={`px-2.5 py-1 rounded text-xs font-bold ${
          fits ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white animate-pulse'
        }`}
      >
        {fits ? 'FIT' : 'EXCEEDED'}
      </span>
    </div>
  );
}

export default function WorkpieceSimulator({ isDark }) {
  const [dimensions, setDimensions] = useState(DEFAULT);
  const canvasRef = useRef(null);

  const updateCanvas = useCallback(() => {
    drawScaledComparison(canvasRef.current, dimensions.x, dimensions.y, dimensions.z, isDark);
  }, [dimensions, isDark]);

  useEffect(() => {
    updateCanvas();
    const handleResize = () => updateCanvas();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateCanvas]);

  const handleChange = (axis, value) => {
    setDimensions((prev) => ({ ...prev, [axis]: Number(value) }));
  };

  const reset = () => setDimensions(DEFAULT);

  const sliders = [
    { axis: 'x', label: 'X-Axis Length (Width)', color: 'bg-red-500', min: 50, max: 1600 },
    { axis: 'y', label: 'Y-Axis Width (Depth)', color: 'bg-emerald-500', min: 50, max: 1000 },
    { axis: 'z', label: 'Z-Axis Height (Thickness)', color: 'bg-blue-500', min: 50, max: 900 },
  ];

  return (
    <section id="simulator" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">ENGINEERING UTILITIES</h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            CNC Workpiece Compatibility Tester
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Input your custom design dimensions in millimeters to see which of our active shop floor machines can
            accommodate your job size in their spatial envelopes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                <Sliders className="w-5 h-5 text-brand-500" /> Adjust Part Envelope
              </h3>
              <p className="text-sm text-slate-500">Slide or input values to match your component dimensions.</p>

              {sliders.map(({ axis, label, color, min, max }) => (
                <div key={axis} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold flex items-center gap-1.5">
                      <span className={`w-3 h-3 ${color} rounded-sm`} /> {label}
                    </span>
                    <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-bold text-brand-600 dark:text-brand-400">
                      {dimensions[axis]} mm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    value={dimensions[axis]}
                    onChange={(e) => handleChange(axis, e.target.value)}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
              {simulatorMachines.map((machine) => (
                <MachineCard key={machine.id} machine={machine} dimensions={dimensions} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Eye className="text-brand-500 w-5 h-5" /> Scaled Machine Bed Comparison
                </h4>
                <p className="text-xs text-slate-500">Dotted bounds indicate total machine axis boundaries.</p>
              </div>
              <span className="text-xs font-mono font-bold text-slate-400">SCALE: 1px = ~3.5mm</span>
            </div>

            <div className="relative flex-grow flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 min-h-[300px]">
              <canvas ref={canvasRef} className="w-full h-full max-h-[360px] aspect-[1.5/1]" />
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-500 justify-between items-center">
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-brand-500 rounded-sm" /> Workpiece Envelope
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 border border-dashed border-slate-400 rounded-sm" /> Selected Limit Block
                </span>
              </div>
              <button
                type="button"
                onClick={reset}
                className="text-brand-500 hover:underline flex items-center gap-1 font-bold"
              >
                <RotateCcw className="w-3 h-3" /> Reset to Default
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
