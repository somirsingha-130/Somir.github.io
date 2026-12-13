import { useState } from 'react';
import { Search, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, FAST_EASE } from './Reveal';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { skills, softSkills, languages } = PORTFOLIO_DATA;

  const filteredSkills = skills
    .filter((cat) =>
      selectedCategory === 'all' ? true : cat.category.toLowerCase().includes(selectedCategory.toLowerCase())
    )
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter((skill) => {
        const matchesName = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTags = skill.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesName || matchesTags;
      }),
    }))
    .filter((cat) => cat.skills.length > 0);

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'programming', label: 'Languages' },
    { id: 'web', label: 'Web & Backend' },
    { id: 'databases', label: 'Databases & CS' },
    { id: 'tools', label: 'Dev Tools' },
  ];

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
              Technical & Soft Skills
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
              Skills & Core Competencies
            </h3>
          </div>

          {/* Live search input */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. Java, MySQL)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-[10px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Interactive Category Filter Buttons with smooth sliding pill */}
      <Reveal delay={0.04}>
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 max-w-fit">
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
                    layoutId="skills-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Technical Skills Grouped Containers */}
      <div className="space-y-4">
        {filteredSkills.map((categoryGroup, groupIdx) => (
          <motion.div
            key={categoryGroup.category}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.32, delay: groupIdx * 0.04, ease: FAST_EASE }}
            className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs will-change-[transform,opacity]"
          >
            <div className="flex items-center justify-between pb-3.5 border-b border-zinc-100 dark:border-zinc-800/80">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                {categoryGroup.category}
              </h4>
              <span className="text-xs text-zinc-400 font-mono">
                {categoryGroup.skills.length} areas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {categoryGroup.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18, ease: FAST_EASE }}
                  className="p-4 rounded-xl bg-zinc-50/70 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-800 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 will-change-transform"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {skill.name}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      {skill.context}
                    </span>
                  </div>

                  {/* Clean unboxed tags with typographic separators */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {skill.tags.map((tag, i) => (
                      <span key={tag} className="flex items-center gap-2">
                        <span>{tag}</span>
                        {i < skill.tags.length - 1 && (
                          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No technical skills matched "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 px-3 py-1.5 text-xs text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Soft Skills & Language Proficiency Row */}
      <Reveal delay={0.06}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="md:col-span-2 rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Soft Skills & Interpersonal Strengths
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {softSkills.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Language Proficiency
              </h4>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="flex items-center justify-between text-xs pb-2.5 border-b border-zinc-100 dark:border-zinc-800/80 last:border-0 last:pb-0"
                  >
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{lang.language}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-4">
              Comfortable collaborating in both Bangla and English environments.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
