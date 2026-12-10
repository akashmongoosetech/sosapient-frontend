import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import type { Product } from '../../data/products';
import { serviceIcon } from '../services/ServiceCard';
import { fadeUp } from './ProductSection';

/**
 * Product card used on /products (full) and the related-products strip
 * (compact). The gradient bar + icon tile inherit each product's identity,
 * so every card looks different while the layout stays consistent.
 */
const ProductCard: React.FC<{
  product: Product;
  index?: number;
  compact?: boolean;
}> = ({ product, index = 0, compact = false }) => {
  const Icon = serviceIcon(product.icon);
  const highlights = product.features.slice(0, 4);

  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: (index % 4) * 0.06 }}
      className="h-full"
    >
      <Link
        to={`/products/${product.slug}`}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-600/25 hover:shadow-2xl hover:shadow-brand-900/10 dark:border-gray-700/70 dark:bg-gray-800 dark:hover:border-brand-400/30 ${
          compact ? 'p-5' : 'p-6'
        }`}
        aria-label={`${product.name} — ${product.tagline}`}
      >
        {/* Gradient identity bar */}
        <span
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.gradient} opacity-70 transition-opacity group-hover:opacity-100`}
          aria-hidden="true"
        />

        <span
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${product.gradient} text-white shadow-lg shadow-brand-900/25 transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>

        <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-gray-900 dark:text-white">
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {product.tagline}
        </p>

        {!compact && (
          <ul className="mt-4 flex-1 space-y-2 border-t border-dashed border-gray-100 pt-4 dark:border-gray-700/60">
            {highlights.map((f) => (
              <li key={f.title} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400"
                  aria-hidden="true"
                />
                <span className="line-clamp-2">{f.title}</span>
              </li>
            ))}
          </ul>
        )}

        <span
          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-all duration-300 group-hover:gap-2.5 dark:text-brand-300 ${
            compact ? 'mt-4' : ''
          }`}
        >
          Explore Product
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
