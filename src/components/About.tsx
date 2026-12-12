import { motion } from 'framer-motion';
import { Server, BrainCircuit, Cloud, Layers } from 'lucide-react';

const highlights = [
  {
    icon: Server,
    title: 'Backend & Microservices',
    description:
      'Architecting high-performance REST APIs and distributed services using Java, Spring Boot, Python, and FastAPI.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & LLM Integration',
    description:
      'Building Retrieval-Augmented Generation (RAG) pipelines, semantic search, and vector database integrations.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Observability',
    description:
      'Deploying and monitoring production workloads on AWS with Prometheus, Grafana, Docker, and CI/CD.',
  },
  {
    icon: Layers,
    title: 'Full-Stack & Product',
    description:
      'Delivering end-to-end applications with React.js and TypeScript, from system design to independent product launches.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid lg:grid-cols-12 gap-12 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              About Me
            </h2>
            <h3 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Backend-first engineer with full-stack & AI depth.
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I am a Software Engineer with approximately 4 years of experience building scalable backend systems,
              microservices, high-performance REST APIs, and modern web applications.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              My work spans the complete software development lifecycle—from system architecture, database design,
              and API development to AWS deployment, Prometheus/Grafana observability, debugging, and performance
              optimization. Alongside enterprise engineering, I independently design, build, and ship web products.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                  <item.icon size={18} />
                </div>
                <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">{item.title}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
