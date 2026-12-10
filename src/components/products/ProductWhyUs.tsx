import React from 'react';
import { motion } from 'framer-motion';
import { PRODUCT_WHY_CHOOSE } from '../../data/products';
import { serviceIcon } from '../services/ServiceCard';
import { fadeUp } from './ProductSection';

/**
 * Shared dark "Why Choose SoSapient Products" band — glass cards over the
 * ink background with a brand glow. Reused by /products and every product
 * detail page (content lives in PRODUCT_WHY_CHOOSE in src/data/products.ts).
 */
const ProductWhyUs: React.FC<{
  title?: string;
  subtitle?: string;
  eyebrow?: string;
}> = ({
  title = 'Why Choose SoSapient Products?',
  subtitle = 'Eight reasons teams choose our software to run day-to-day operations.',
  eyebrow = 'Why SoSapient'
}) => (
  <section className="relative overflow-hidden bg-gray-950 py-14 sm:py-20">
    <span
      className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl"
      aria-hidden="true"
    />
    <span
      className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl"
      aria-hidden="true"
    />
    <span
      className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:20px_20px]"
      aria-hidden="true"
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200 ring-1 ring-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-300" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        <p className="mt-3 text-base text-gray-300 sm:text-lg">{subtitle}</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCT_WHY_CHOOSE.map((item, i) => {
          const Icon = serviceIcon(item.icon);
          return (
            <motion.div
              key={item.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 4) * 0.06 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.08]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-900/40 transition-transform group-hover:scale-105">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{item.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProductWhyUs;
