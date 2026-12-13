import { useState } from 'react';
import { Mail, MapPin, Phone, GraduationCap, Download, FileText, Check, Copy, Github, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { FAST_EASE } from './Reveal';

interface ProfileCardProps {
  onOpenResume: () => void;
}

export function ProfileCard({ onOpenResume }: ProfileCardProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { profile } = PORTFOLIO_DATA;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(profile.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: FAST_EASE }}
      className="w-full lg:w-80 shrink-0 gpu-accelerated lg:sticky lg:top-24"
    >
      <div className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs transition-colors">
        {/* Avatar Container */}
        <div className="relative mb-5 group">
          <div className="w-full aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60 shadow-inner flex items-center justify-center">
            {!imageError ? (
              <img
                src={profile.avatar}
                alt={`${profile.name} — ${profile.title}`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-300 ease-out will-change-transform"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <span className="text-3xl font-bold text-zinc-400 dark:text-zinc-500 font-mono">
                  {profile.initials}
                </span>
                <span className="text-xs text-zinc-500 mt-2 font-medium">{profile.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Identity & Role */}
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {profile.name}
          </h1>
          <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-1">
            {profile.title}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {profile.subtitle}
          </p>
        </div>

        {/* Status banner */}
        <div className="mb-5 px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/50 text-xs text-zinc-600 dark:text-zinc-300 text-center font-medium">
          {profile.status}
        </div>

        {/* Authentic CV Specs list */}
        <div className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-400 border-t border-b border-zinc-100 dark:border-zinc-800/80 py-4 mb-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-zinc-500 shrink-0">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>University</span>
            </span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200 text-right">
              Metropolitan University
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-zinc-500 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
              <span>Location</span>
            </span>
            <span className="font-medium text-zinc-800 dark:text-zinc-200 text-right">
              {profile.locationShort}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-zinc-500 shrink-0">
              <Phone className="w-3.5 h-3.5" />
              <span>Phone</span>
            </span>
            <button
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1 font-mono font-medium text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer tabular-nums"
              title="Click to copy phone number"
            >
              <span>{profile.phone}</span>
              {copiedPhone ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 text-zinc-400" />}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-zinc-500 shrink-0">
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </span>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
              title="Click to copy email address"
            >
              <span>{copiedEmail ? 'Copied!' : 'Copy Address'}</span>
              {copiedEmail ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-zinc-500 shrink-0">
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </span>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-medium text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline truncate"
              title="View GitHub Profile"
            >
              <span>{profile.socials.githubHandle}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="space-y-2.5">
          <motion.a
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white bg-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 rounded-xl hover:bg-zinc-800 dark:hover:bg-emerald-400 transition-colors shadow-xs"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Somir</span>
          </motion.a>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onOpenResume}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-zinc-500" />
            <span>View Interactive CV</span>
          </motion.button>

          <motion.a
            whileTap={{ scale: 0.98 }}
            href={profile.cvPdfUrl}
            download="Somir_Singha_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2 px-4 text-xs font-medium text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/80 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 rounded-xl transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" />
            <span>Download CV (PDF)</span>
          </motion.a>
        </div>

        {/* Quiet footer info */}
        <div className="mt-5 pt-4 text-center border-t border-zinc-100 dark:border-zinc-800/80">
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-mono">
            {profile.email}
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
