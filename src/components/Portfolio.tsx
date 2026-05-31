import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import DynamicIcon from './DynamicIcon';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'app' | 'ux'>('all');

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Websites & Portals' },
    { id: 'app', label: 'Mobile Applications' },
    { id: 'ux', label: 'UI/UX Design' }
  ];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeTab === 'all') return true;
    return project.category === activeTab;
  });

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" id="portfolio-header">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 dark:bg-indigo-500/20 px-3.5 py-1 rounded-full text-indigo-700 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider font-mono">
              CURATED MASTERPIECES
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
              Case Studies Defining Digital Quality
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 font-sans">
              Take a self-directed tour of our previous web development and mobile application deployments. No empty visuals - every deployment is built to generate real commerce results.
            </p>
          </div>

          {/* Dynamic Switch Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 p-1.5 bg-white dark:bg-white/5 rounded-2xl border border-slate-200/60 dark:border-white/10 self-start md:self-end" id="portfolio-filter-tabs">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-bold font-sans transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-indigo-650 text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid with Framer Motion transitions */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          id="portfolio-projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={project.id}
                className="group relative bg-white dark:bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-200/50 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                id={`project-card-${project.id}`}
              >
                
                {/* Image Wrapper */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Result Metric Banner Overlay */}
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-md flex items-center gap-1">
                    <DynamicIcon name="TrendingUp" className="w-3.5 h-3.5" />
                    <span>{project.results.value} ({project.results.label})</span>
                  </div>

                  {/* Category Pill Tag Overlay */}
                  <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white/90 text-[10px] font-mono tracking-wider uppercase px-3 py-1 rounded-lg">
                    {project.category === 'web' ? 'Web Application' : project.category === 'app' ? 'Mobile App' : 'UI UX System'}
                  </div>
                </div>

                {/* Content Case Study body info */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono font-medium">
                      Client: {project.client}
                    </div>
                    <h3 className="font-display font-semibold text-xl text-slate-900 dark:text-white leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack & Action Consultation button */}
                  <div className="space-y-5 pt-6 border-t border-slate-100 dark:border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 text-[11px] font-mono px-2.5 py-1 rounded-lg border border-slate-200/20 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.projectLink}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-650 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors group/link"
                    >
                      <span>Inquire about custom solution</span>
                      <DynamicIcon name="ArrowRight" className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
