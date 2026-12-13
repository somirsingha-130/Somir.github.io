import { useEffect, useState } from 'react';
import { X, Printer, Copy, Check, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FAST_EASE } from './Reveal';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const { profile, education, projects, leadership, softSkills, languages, otherActivities } = PORTFOLIO_DATA;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyMarkdown = () => {
    const markdown = `# ${profile.name}
${profile.title} | ${profile.subtitle}
Phone: ${profile.phone} | Email: ${profile.email} | Address: ${profile.address} | GitHub: ${profile.socials.github}

## Professional Summary
${profile.bio}

## Education
${education.map((edu) => `- ${edu.degree} — ${edu.institution} (${edu.period})`).join('\n')}

## Technical Skills
- Programming Languages: C, C++, Java, Python
- Web Technologies: HTML, CSS, JavaScript, Bootstrap
- Backend Development: Node.js
- Database: MySQL, SQL
- Core Knowledge: Object-Oriented Programming, Data Structures & Algorithms, Database Management Systems
- Development Tools: Code::Blocks, NetBeans, VS Code

## Academic Projects
${projects.map((p) => `### ${p.title}\n${p.highlights.map((h) => `- ${h}`).join('\n')}`).join('\n\n')}

## Leadership & Extracurricular Activities
${leadership.map((l) => `### ${l.organization} — ${l.role}\n${l.activities.map((a) => `- ${a}`).join('\n')}`).join('\n\n')}

## Other Activities
${otherActivities.map((a) => `- ${a}`).join('\n')}

## Soft Skills
${softSkills.map((s) => `- ${s}`).join('\n')}

## Language Proficiency
${languages.map((l) => `- ${l.language}: ${l.proficiency}`).join('\n')}
`;

    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: FAST_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-zinc-950/80 backdrop-blur-xs"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            key="resume-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: FAST_EASE }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl z-10 flex flex-col will-change-[transform,opacity]"
          >
            {/* Modal Toolbar (Sticky) */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 px-6 py-3.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                  Curriculum Vitae — {profile.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.cvPdfUrl}
                  download="Somir_Singha_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Original PDF</span>
                </a>

                <button
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                  title="Copy CV as text"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-white bg-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>

                <button
                  onClick={onClose}
                  className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer ml-1"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Body */}
            <div className="p-6 sm:p-10 space-y-7 print:p-0 print:space-y-4">
              {/* Header Block */}
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 uppercase">
                      {profile.name}
                    </h2>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                      {profile.title} | {profile.subtitle}
                    </p>
                  </div>

                  <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1 sm:text-right">
                    <p>Phone: <span className="font-mono">{profile.phone}</span></p>
                    <p>
                      Email:{' '}
                      <a href={`mailto:${profile.email}`} className="text-emerald-600 dark:text-emerald-400 underline">
                        {profile.email}
                      </a>
                    </p>
                    <p>
                      GitHub:{' '}
                      <a
                        href={profile.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 dark:text-emerald-400 underline font-mono"
                      >
                        github.com/{profile.socials.githubHandle}
                      </a>
                    </p>
                    <p>Address: {profile.address}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-1.5">
                    Professional Summary
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {profile.bio}
                  </p>
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-3">
                  Education
                </h3>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">{edu.degree}</div>
                        <div className="text-zinc-500 dark:text-zinc-400">{edu.institution}</div>
                      </div>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 sm:mt-0">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-3">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block mb-0.5">Programming Languages</span>
                    <span className="text-zinc-600 dark:text-zinc-400">C, C++, Java, Python</span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block mb-0.5">Web & Backend</span>
                    <span className="text-zinc-600 dark:text-zinc-400">HTML, CSS, JavaScript, Bootstrap, Node.js</span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block mb-0.5">Database & Core Knowledge</span>
                    <span className="text-zinc-600 dark:text-zinc-400">MySQL, SQL, OOP, DSA, DBMS</span>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 block mb-0.5">Development Tools</span>
                    <span className="text-zinc-600 dark:text-zinc-400">Code::Blocks, NetBeans, VS Code</span>
                  </div>
                </div>
              </div>

              {/* Academic Projects */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-3">
                  Academic Projects
                </h3>
                <div className="space-y-4">
                  {projects.map((p) => (
                    <div key={p.id} className="space-y-1">
                      <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{p.title}</div>
                      <ul className="space-y-1 pl-4 list-disc text-xs text-zinc-600 dark:text-zinc-300">
                        {p.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leadership & Extracurricular Activities */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-3">
                  Leadership & Extracurricular Activities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {leadership.map((l) => (
                    <div key={l.id} className="space-y-1">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {l.organization} — <span className="text-emerald-600 dark:text-emerald-400">{l.role}</span>
                      </div>
                      <ul className="space-y-1 pl-4 list-disc text-xs text-zinc-600 dark:text-zinc-300">
                        {l.activities.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft Skills, Languages, Career Interest */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-5 text-xs">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-2">
                    Soft Skills
                  </h3>
                  <ul className="space-y-1 pl-4 list-disc text-zinc-600 dark:text-zinc-300">
                    {softSkills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-2">
                      Language Proficiency
                    </h3>
                    <ul className="space-y-1 text-zinc-600 dark:text-zinc-300">
                      {languages.map((l) => (
                        <li key={l.language}>
                          <strong className="text-zinc-800 dark:text-zinc-200">{l.language}:</strong> {l.proficiency}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 mb-1.5">
                      Career Interest
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-300">
                      Software Development, Backend Development, Artificial Intelligence, and Problem Solving.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
