import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { independentProducts } from '@/data/portfolioData';

const Products = () => {
  return (
    <section id="products" className="py-20 border-t border-zinc-200/70 dark:border-zinc-800/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            Products & Experiments
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Things I've Built Independently
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            Live web games and interactive products designed, engineered, and deployed end-to-end.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {independentProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div>
                {/* Image Preview Header */}
                <div className="relative h-48 overflow-hidden border-b border-zinc-200/60 dark:border-zinc-800 bg-zinc-900">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-full bg-zinc-950/80 text-zinc-100 border border-white/10 backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h4 className="text-xl font-bold text-white">{product.title}</h4>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-1.5">
                    {product.mechanics.map((m) => (
                      <li key={m} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                        <span className="text-indigo-500 mt-0.5">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {product.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {product.githubUrl && (
                    <a
                      href={product.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <Github size={15} />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
