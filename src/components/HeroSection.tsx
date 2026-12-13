import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FAST_EASE } from './Reveal';

export function HeroSection() {
  const { profile, highlights } = PORTFOLIO_DATA;

  return (
    <section id="about" className="scroll-mt-24 space-y-8">
      {/* Editorial Intro Box */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: FAST_EASE }}
        className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 sm:p-8 shadow-xs will-change-[transform,opacity]"
      >
        <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3 tracking-wide uppercase">
          Professional Summary
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight text-balance">
          CSE student building practical software, web databases, and intelligent systems.
        </h2>

        <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          {profile.bio}
        </p>

        {/* Core interests with clean typographic separation */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Career Interests:</span>
          <span>Software Development</span>
          <span aria-hidden="true">·</span>
          <span>Backend Development</span>
          <span aria-hidden="true">·</span>
          <span>Artificial Intelligence</span>
          <span aria-hidden="true">·</span>
          <span>Problem Solving</span>
        </div>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 rounded-xl hover:bg-zinc-800 dark:hover:bg-emerald-400 transition-colors shadow-xs"
          >
            <span>Explore Academic Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800/90 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors"
          >
            <span>Contact Me</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Authentic Highlights Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.06 + idx * 0.05, ease: FAST_EASE }}
            whileHover={{ y: -3 }}
            className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-5 shadow-xs transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 will-change-transform"
          >
            <div className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-mono tabular-nums tracking-tight">
              {item.value}
            </div>
            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mt-1">
              {item.label}
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">
              {item.context}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
