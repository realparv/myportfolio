import { motion } from 'framer-motion';
import { Briefcase, Calendar, Activity } from 'lucide-react';
import { experiences } from '@/data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Experience
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Professional Experience
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            Building production backend systems, microservices, and observability platforms.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{exp.role}</h4>
                    {exp.isCurrent && (
                      <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                    <Briefcase size={16} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 font-mono">
                  <Calendar size={14} />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.featuredWork && (
                <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                      <Activity size={14} />
                      <span>Featured Work at {exp.company}</span>
                    </div>
                    <h5 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {exp.featuredWork.title}
                    </h5>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 mb-5">
                      {exp.featuredWork.subtitle}
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-5">
                      {exp.featuredWork.pillars.map((pillar) => (
                        <div key={pillar.name} className="space-y-2">
                          <h6 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                            {pillar.name}
                          </h6>
                          <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                            {pillar.points.map((pt, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-indigo-500 mt-0.5">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.featuredWork.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
