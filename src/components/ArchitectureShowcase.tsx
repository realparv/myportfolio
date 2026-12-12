import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Database, Globe, Layers, Server, Activity, Sparkles } from 'lucide-react';

const ragSteps = [
  { label: 'User', sub: 'Query', icon: Globe },
  { label: 'React Frontend', sub: 'UI Client', icon: Layers },
  { label: 'FastAPI', sub: 'API Layer', icon: Server },
  { label: 'Retrieval Layer', sub: 'LangChain', icon: Cpu },
  { label: 'Vector DB', sub: 'FAISS / Chroma', icon: Database },
  { label: 'LLM', sub: 'OpenAI / HF', icon: Sparkles },
];

const microservicesSteps = [
  { label: 'API Gateway', sub: 'Routing & Auth', icon: Globe },
  { label: 'Spring Boot', sub: 'Microservices', icon: Server },
  { label: 'Kafka Bus', sub: 'Event Stream', icon: Layers },
  { label: 'Data Stores', sub: 'Postgres / ES', icon: Database },
  { label: 'Observability', sub: 'Prometheus / Grafana', icon: Activity },
];

const ArchitectureShowcase = () => {
  return (
    <section id="architecture" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            AI & Backend Specialization
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Engineering Intelligent & Scalable Systems
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
            From distributed Java Spring Boot microservices and event-driven pipelines to Python FastAPI backends
            powering Retrieval-Augmented Generation (RAG) and semantic search.
          </p>
        </div>

        <div className="space-y-8">
          {/* RAG Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  Retrieval-Augmented Generation (RAG) Pipeline
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Context-aware LLM responses grounded in vector embeddings and semantic retrieval.
                </p>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 self-start sm:self-center">
                AI Architecture
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {ragSteps.map((step, idx) => (
                <div key={step.label} className="flex items-center gap-3">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70">
                    <step.icon size={16} className="text-indigo-500 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{step.label}</div>
                      <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">{step.sub}</div>
                    </div>
                  </div>
                  {idx < ragSteps.length - 1 && (
                    <ArrowRight size={14} className="text-zinc-400 dark:text-zinc-600 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Microservices Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  Event-Driven Microservices & Observability
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  High-throughput REST APIs, asynchronous Kafka messaging, and real-time Prometheus/Grafana monitoring.
                </p>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 self-start sm:self-center">
                Backend Architecture
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {microservicesSteps.map((step, idx) => (
                <div key={step.label} className="flex items-center gap-3">
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70">
                    <step.icon size={16} className="text-emerald-500 flex-shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{step.label}</div>
                      <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">{step.sub}</div>
                    </div>
                  </div>
                  {idx < microservicesSteps.length - 1 && (
                    <ArrowRight size={14} className="text-zinc-400 dark:text-zinc-600 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureShowcase;
