import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

const Hero = () => {
  return (
    <section id="home" className="pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Typographic Identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {personalInfo.availability}
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {personalInfo.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400 font-mono">
                {personalInfo.title}
              </p>
            </div>

            <p className="text-xl sm:text-2xl font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
              "{personalInfo.tagline}"
            </p>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              {personalInfo.supportingDescription}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
              >
                View Projects
                <ArrowRight size={16} />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Engineering Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-sm overflow-hidden hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors">
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-indigo-500" />
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    parv-sharma.config.ts
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Ready to collaborate
                  </span>
                </div>
              </div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
                }}
                className="p-5 font-mono text-xs sm:text-sm space-y-2.5 text-zinc-700 dark:text-zinc-300 leading-relaxed"
              >
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }}>
                  <span className="text-indigo-600 dark:text-indigo-400">const</span>{' '}
                  <span className="text-zinc-900 dark:text-zinc-100">engineer</span> = {'{'}
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  role: <span className="text-emerald-600 dark:text-emerald-400">'Backend & AI Engineer'</span>,
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  experience: <span className="text-amber-600 dark:text-amber-400">'~4 years'</span>,
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  coreStack: [
                  <span className="text-emerald-600 dark:text-emerald-400">'Java'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Spring Boot'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Python'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'FastAPI'</span>],
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  aiSystems: [
                  <span className="text-emerald-600 dark:text-emerald-400">'LLMs'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'RAG'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Vector DBs'</span>],
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  cloudAndObs: [
                  <span className="text-emerald-600 dark:text-emerald-400">'AWS'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Prometheus'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Grafana'</span>],
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }} className="pl-4">
                  location: <span className="text-emerald-600 dark:text-emerald-400">'{personalInfo.location}'</span>
                </motion.div>
                <motion.div
                  variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-1"
                >
                  <span>{'}'};</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block w-2 h-4 bg-indigo-500 rounded-[1px]"
                  />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
