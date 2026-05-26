import { clients } from '../data/projects';

export default function ClientsGrid() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.25em] mb-10">
          Trusted By Automotive & Mold Manufacturers
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm font-extrabold text-slate-600 dark:text-slate-400">
          {clients.map((client) => (
            <div
              key={client}
              className="p-4 border border-slate-200/60 dark:border-slate-800 rounded-lg hover:border-brand-500 transition"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
