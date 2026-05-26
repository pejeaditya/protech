import { useState } from 'react';
import { CheckCircle, Combine, Cylinder, Layers, Wrench } from 'lucide-react';
import { serviceCategories, serviceContent } from '../data/services';
import ServiceVisual from './ServiceVisual';

const iconMap = {
  wrench: Wrench,
  layers: Layers,
  cylinder: Cylinder,
  combine: Combine,
};

export default function ServicesSection() {
  const [active, setActive] = useState('fixtures');
  const content = serviceContent[active];
  const Icon = iconMap[content.icon] || Wrench;

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">
            DESIGN & MANUFACTURING CAPABILITIES
          </h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Heavy-Duty Engineering Solutions
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            We combine direct mechanical design expertise (M. Tech. background) with reliable shop floor machining
            to supply high-performance parts.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                active === cat.id
                  ? 'bg-brand-500 text-white shadow-lg'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 dark:bg-slate-950/60 p-6 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="text-brand-500 font-bold flex items-center gap-2">
                <Icon className="w-5 h-5" /> {content.badge}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{content.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{content.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
                {content.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 font-semibold">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-md">
            <ServiceVisual type={content.visual} />
          </div>
        </div>
      </div>
    </section>
  );
}
