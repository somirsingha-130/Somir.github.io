import { Code, Database, BrainCircuit, Users, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem, FAST_EASE } from './Reveal';

export function ServicesSection() {
  const { careerInterests } = PORTFOLIO_DATA;

  const iconMap: Record<string, React.ReactNode> = {
    'software-dev': <Code className="w-5 h-5 text-emerald-500" />,
    'backend-db': <Database className="w-5 h-5 text-emerald-500" />,
    'ai-algorithms': <BrainCircuit className="w-5 h-5 text-emerald-500" />,
    'leadership-collab': <Users className="w-5 h-5 text-emerald-500" />,
  };

  return (
    <section className="space-y-6">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
              Career Interests & Focus Areas
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
              Where I Focus & Contribute
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm">
            Combining foundational computer science knowledge with web development, database management, and team leadership.
          </p>
        </div>
      </Reveal>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {careerInterests.map((area) => (
          <StaggerItem key={area.id}>
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: FAST_EASE }}
              className="group h-full rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 flex flex-col justify-between will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/60 text-zinc-800 dark:text-zinc-200">
                    {iconMap[area.id]}
                  </span>
                  <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                    {area.number}.
                  </span>
                </div>

                <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {area.title}
                </h4>

                <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {area.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1.5">
                {area.points.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
