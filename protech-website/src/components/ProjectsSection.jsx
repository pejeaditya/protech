import { projects } from '../data/projects';
import ProjectVisual from './ProjectVisual';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">PROVEN TRACK RECORD</h2>
          <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Delivered Industrial Projects
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Each component is engineered to match exact digital blueprints, backed by real-world quality control checks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="aspect-video bg-slate-100 dark:bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center p-4 border border-slate-200 dark:border-slate-800">
                  <ProjectVisual type={project.visual} />
                </div>
                <div className="text-xs font-bold text-brand-500">{project.category}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="text-xs text-slate-500">{project.client}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
