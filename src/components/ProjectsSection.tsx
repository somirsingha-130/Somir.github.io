import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { Reveal, FAST_EASE } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const { projects } = PORTFOLIO_DATA;

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'Web & Database', label: 'Web & Database' },
    { id: 'AI & Algorithms', label: 'AI & Algorithms' },
    { id: 'Robotics & Hardware', label: 'Robotics' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
              Academic Portfolio
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
              Academic & Technical Projects
            </h3>
          </div>

          {/* Clean Segmented Filter Tabs with spring layoutId */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-active-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-lg shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.34, delay: idx * 0.05, ease: FAST_EASE }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 overflow-hidden shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between will-change-transform"
          >
            <div>
              {/* Domain-Native Project Preview Visual */}
              <div
                onClick={() => onSelectProject(project)}
                className="relative aspect-16/9 bg-zinc-950 overflow-hidden cursor-pointer border-b border-zinc-100 dark:border-zinc-800/80"
              >
                <div className="w-full h-full group-hover:scale-103 transition-transform duration-300 ease-out will-change-transform">
                  <ProjectPreviewVisual visualType={project.visualType} title={project.title} />
                </div>

                <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <span className="px-3.5 py-1.5 text-xs font-semibold text-zinc-900 bg-white/95 rounded-lg shadow-md backdrop-blur-xs">
                    Inspect Project Details
                  </span>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.context}</span>
                </div>

                <h4
                  onClick={() => onSelectProject(project)}
                  className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                >
                  {project.title}
                </h4>

                <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Highlight */}
                <div className="mt-4 p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                  <span className="font-medium">{project.highlight}</span>
                </div>

                {/* Tech Stack Tags (clean unboxed inline tags) */}
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">Focus & Tech:</span>
                  {project.tags.map((t, i) => (
                    <span key={t} className="flex items-center gap-2">
                      <span className="font-mono text-[11px]">{t}</span>
                      {i < project.tags.length - 1 && (
                        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Card Action */}
            <div className="p-5 sm:p-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 mt-2 flex items-center justify-between">
              <button
                onClick={() => onSelectProject(project)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer inline-flex items-center gap-1"
              >
                <span>View Project Summary</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] text-zinc-400 font-mono">{project.role}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
