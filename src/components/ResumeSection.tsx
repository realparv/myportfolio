import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Eye, Mail, X, Printer } from 'lucide-react';
import { personalInfo, experiences, skillCategories } from '@/data/portfolioData';

const ResumeSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handlePrintResume = () => {
    setIsResumeOpen(true);
    setTimeout(() => {
      window.print();
    }, 250);
  };

  return (
    <section id="resume" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-8 sm:p-12 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3">
            Resume
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            Let's Build Something Great Together.
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Explore my professional experience, technical expertise, and the projects I've worked on.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handlePrintResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
            >
              <Download size={16} />
              <span>Download Resume (PDF)</span>
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Eye size={16} />
              <span>View Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* ATS-Friendly Resume Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white text-zinc-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-6 no-print">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  ATS-Friendly Resume Preview
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800"
                  >
                    <Printer size={14} />
                    <span>Save as PDF</span>
                  </button>
                  <button
                    onClick={() => setIsResumeOpen(false)}
                    aria-label="Close resume preview"
                    className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Resume Content */}
              <div className="space-y-6 text-sm leading-relaxed">
                <header className="border-b border-zinc-300 pb-4">
                  <h1 className="text-2xl font-bold text-zinc-900">{personalInfo.name}</h1>
                  <p className="text-base font-medium text-indigo-700">{personalInfo.title}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 mt-2">
                    <span>{personalInfo.location}</span>
                    <span>•</span>
                    <span>{personalInfo.email}</span>
                    <span>•</span>
                    <span>{personalInfo.phone}</span>
                    <span>•</span>
                    <span>github.com/realparv</span>
                    <span>•</span>
                    <span>linkedin.com/in/realparv</span>
                  </div>
                </header>

                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Summary</h2>
                  <p className="text-zinc-700">{personalInfo.supportingDescription}</p>
                </section>

                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                    Professional Experience
                  </h2>
                  <div className="space-y-4">
                    {experiences.map((exp) => (
                      <div key={`${exp.company}-${exp.role}`}>
                        <div className="flex justify-between items-baseline">
                          <h3 className="font-bold text-zinc-900">
                            {exp.role} — <span className="font-medium text-zinc-700">{exp.company}</span>
                          </h3>
                          <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                        </div>
                        <ul className="list-disc pl-5 mt-1.5 space-y-1 text-zinc-700">
                          {exp.description.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                    Technical Skills
                  </h2>
                  <div className="space-y-1.5 text-zinc-700">
                    {skillCategories.map((cat) => (
                      <div key={cat.title}>
                        <span className="font-semibold text-zinc-900">{cat.title}: </span>
                        <span>{cat.skills.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ResumeSection;
