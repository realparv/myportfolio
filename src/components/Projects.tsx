import { motion } from 'framer-motion';
import { ExternalLink, Github, Building2 } from 'lucide-react';
import { featuredProjects } from '@/data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Featured Work
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Featured Professional Projects
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            Production systems, distributed platforms, and AI pipelines I have architected and contributed to.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{project.title}</h4>
                    {project.company && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                        <Building2 size={13} />
                        <span>{project.company}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                  {project.overview}
                </p>

                <div className="space-y-3 text-xs sm:text-sm border-t border-zinc-100 dark:border-zinc-800/80 pt-4 mb-5">
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">Problem: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">{project.problemSolved}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">Contribution: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">{project.contribution}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">Architecture: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">{project.architecture}</span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-6">
                  {project.keyFeatures.map((feat) => (
                    <li key={feat} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                      <span className="text-indigo-500 mt-0.5">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
