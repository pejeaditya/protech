import { Cpu, Layers, MessagesSquare, Package } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: MessagesSquare,
    title: 'Concept Definition',
    description:
      'In-depth discovery, analyzing your specific production requirements, cycle challenges, or physical parameters for reverse engineering.',
  },
  {
    num: '02',
    icon: Layers,
    title: '3D CAD Modeling',
    description:
      'Suggesting raw material grades aligned to batch volumes. Execution of rigorous 3D models with built-in stress and tolerance simulations.',
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Functional Prototyping',
    description:
      'Developing scaled samples and initial test blocks. Executing structural and functional trials to refine production parameters.',
  },
  {
    num: '04',
    icon: Package,
    title: 'Continuous Production',
    description:
      'Full machine setup, tooling tests, and quality audits to establish robust assembly procedures matching your monthly delivery targets.',
  },
];

export default function MethodologyTimeline() {
  return (
    <section id="methodology" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">ENGINEERING TIMELINE</h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Step-by-Step Production Roadmap
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            We maintain structured quality gates at every milestone to ensure precise compliance with your
            specifications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm relative group hover:border-brand-500 transition-all"
              >
                <span className="absolute top-4 right-4 font-tech text-4xl font-extrabold text-slate-200 dark:text-slate-800">
                  {step.num}
                </span>
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
