import { machines } from '../data/machines';

export default function MachinerySection() {
  return (
    <section id="capabilities" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">SHOP FLOOR INFRASTRUCTURE</h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Machinery Inventory Specs
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Our shop floor features heavy vertical machining centers (VMC) with 4-axis preparation and automatic tool
            changers to manage intricate profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {machines.map((machine) => (
            <div
              key={machine.name}
              className="bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-xs font-bold">{machine.tag}</span>
                  <span className="text-xs font-bold text-slate-400">{machine.model}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{machine.name}</h3>
                <p className="text-xs text-slate-500">{machine.description}</p>
                <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {machine.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="text-slate-900 dark:text-white font-mono">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
