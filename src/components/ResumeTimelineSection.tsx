import { useState } from 'react';
import { Award, GraduationCap, MapPin, FileText, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, FAST_EASE } from './Reveal';

interface ResumeTimelineSectionProps {
  onOpenResume: () => void;
}

export function ResumeTimelineSection({ onOpenResume }: ResumeTimelineSectionProps) {
  const [activeTab, setActiveTab] = useState<'leadership' | 'education'>('leadership');
  const { leadership, education, otherActivities } = PORTFOLIO_DATA;

  return (
    <section id="leadership" className="scroll-mt-24 space-y-6">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
              Background & Credentials
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
              Leadership, Activities & Education
            </h3>
          </div>

          {/* Tab switcher + CV Button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80">
              <button
                onClick={() => setActiveTab('leadership')}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  activeTab === 'leadership'
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {activeTab === 'leadership' && (
                  <motion.span
                    layoutId="resume-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-lg shadow-xs"
                  />
                )}
                <Award className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Leadership & Activities</span>
              </button>

              <button
                onClick={() => setActiveTab('education')}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  activeTab === 'education'
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {activeTab === 'education' && (
                  <motion.span
                    layoutId="resume-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-lg shadow-xs"
                  />
                )}
                <GraduationCap className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Education</span>
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Full CV</span>
            </motion.button>
          </div>
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        {activeTab === 'leadership' ? (
          <motion.div
            key="leadership-tab"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: FAST_EASE }}
            className="space-y-4 will-change-[transform,opacity]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {leadership.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: FAST_EASE }}
                  className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between will-change-transform"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                      <div>
                        <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          {item.category}
                        </span>
                        <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
                          {item.organization}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-3 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {item.role}
                    </div>

                    <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1.5">
                    {item.activities.map((act, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Competitions & Other Activities */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                <Trophy className="w-4 h-4 text-emerald-500" />
                <span>Competitions, Hackathons & Other Activities</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {otherActivities.map((act, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="education-tab"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: FAST_EASE }}
            className="space-y-4 will-change-[transform,opacity]"
          >
            {education.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: FAST_EASE }}
                className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors will-change-transform"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {item.degree}
                    </h4>
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {item.institution}
                    </p>
                  </div>

                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{item.location}</span>
                  </span>
                  {item.note && (
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">{item.note}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
