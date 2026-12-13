import { useState, FormEvent } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Copy, Check, AlertCircle, ArrowUpRight, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Reveal, FAST_EASE } from './Reveal';

export function ContactSection() {
  const { profile } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Internship / Junior Developer Role',
    timeline: 'Immediate',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a short message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please write at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${formData.inquiryType} — from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nInquiry Type: ${formData.inquiryType}\nTimeline: ${formData.timeline}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="scroll-mt-24 space-y-6">
      <Reveal>
        <div>
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
            Get In Touch
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-1">
            Connect With Somir Singha
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Interested in discussing software development internships, junior developer opportunities, academic collaborations, or hackathons? Reach out directly or send a message below.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Contact Info Column (2/5) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 shadow-xs space-y-5">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
                Contact Information
              </h4>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
                  <Mail className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Email</div>
                  <div className="text-xs sm:text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100 truncate mt-0.5">
                    {profile.email}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      onClick={handleCopyEmail}
                      className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
                    </button>
                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 inline-flex items-center gap-1"
                    >
                      <span>Send Mail</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
                  <Phone className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Phone</div>
                  <div className="text-xs sm:text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 tabular-nums">
                    {profile.phone}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      onClick={handleCopyPhone}
                      className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedPhone ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedPhone ? 'Copied' : 'Copy Number'}</span>
                    </button>
                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    <a
                      href={`tel:${profile.phone}`}
                      className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 inline-flex items-center gap-1"
                    >
                      <span>Call</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Address</div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {profile.address}
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {profile.university}
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
                  <Github className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">GitHub</div>
                  <div className="text-xs sm:text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100 truncate mt-0.5">
                    github.com/{profile.socials.githubHandle}
                  </div>
                  <div className="mt-1">
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>View Repositories</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column (3/5) */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/80 p-6 sm:p-8 shadow-xs">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: FAST_EASE }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          Your Name <span className="text-emerald-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: '' });
                          }}
                          placeholder="e.g. Tariq Ahmed"
                          className={`w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden transition-all ${
                            errors.name
                              ? 'border-rose-400 dark:border-rose-600 focus:ring-1 focus:ring-rose-500'
                              : 'border-zinc-200 dark:border-zinc-700/80 focus:ring-1 focus:ring-emerald-500'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          Email Address <span className="text-emerald-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: '' });
                          }}
                          placeholder="e.g. name@company.com"
                          className={`w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden transition-all ${
                            errors.email
                              ? 'border-rose-400 dark:border-rose-600 focus:ring-1 focus:ring-rose-500'
                              : 'border-zinc-200 dark:border-zinc-700/80 focus:ring-1 focus:ring-emerald-500'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          Inquiry Subject
                        </label>
                        <select
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                        >
                          <option value="Internship / Junior Developer Role">Internship / Junior Developer Role</option>
                          <option value="Web & Database Project">Web & Database Project</option>
                          <option value="Hackathon / Team Collaboration">Hackathon / Team Collaboration</option>
                          <option value="Academic / Technical Inquiry">Academic / Technical Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                          Timeline
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                        >
                          <option value="Immediate">Immediate</option>
                          <option value="Within 1 month">Within 1 month</option>
                          <option value="1 — 3 months">1 — 3 months</option>
                          <option value="Flexible">Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                          Message <span className="text-emerald-500">*</span>
                        </label>
                        <span className="text-[10px] text-zinc-400 font-mono">
                          {formData.message.length} chars
                        </span>
                      </div>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: '' });
                        }}
                        placeholder="Share details about the opportunity, project, or collaboration..."
                        className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-hidden transition-all ${
                          errors.message
                            ? 'border-rose-400 dark:border-rose-600 focus:ring-1 focus:ring-rose-500'
                            : 'border-zinc-200 dark:border-zinc-700/80 focus:ring-1 focus:ring-emerald-500'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 rounded-xl hover:bg-zinc-800 dark:hover:bg-emerald-400 transition-colors shadow-xs disabled:opacity-70 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'Preparing Message...' : 'Send Message'}</span>
                      </motion.button>

                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:underline"
                      >
                        <span>Open in email app</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: FAST_EASE }}
                    className="py-8 text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-800">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        Message Ready to Send!
                      </h4>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                        Thank you, <strong className="text-zinc-900 dark:text-zinc-200">{formData.name}</strong>. Because this is a static portfolio site, click below to dispatch your message directly via your email client to{' '}
                        <strong className="text-zinc-900 dark:text-zinc-200">{profile.email}</strong>.
                      </p>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 rounded-lg hover:bg-zinc-800 dark:hover:bg-emerald-400 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Email Client</span>
                      </a>

                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            inquiryType: 'Internship / Junior Developer Role',
                            timeline: 'Immediate',
                            message: '',
                          });
                        }}
                        className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
