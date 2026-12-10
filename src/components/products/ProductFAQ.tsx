import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import type { ProductFaq } from '../../data/products';
import { SectionShell, fadeUp } from './ProductSection';

/** Expandable FAQ accordion with FAQPage JSON-LD emitted by the page itself. */
const ProductFAQ: React.FC<{
  faqs: ProductFaq[];
  idPrefix?: string;
  title?: React.ReactNode;
  eyebrow?: string;
}> = ({ faqs, idPrefix = 'product-faq', title = 'Frequently Asked Questions', eyebrow = 'FAQ' }) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionShell eyebrow={eyebrow} title={title} tinted>
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          const panelId = `${idPrefix}-${i}`;
          return (
            <motion.div
              key={f.q}
              {...fadeUp}
              className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors dark:bg-gray-800 ${
                isOpen
                  ? 'border-brand-600/40 shadow-lg shadow-brand-900/5'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <span className="flex items-start gap-2.5 font-semibold text-gray-900 dark:text-white">
                  <HelpCircle
                    className={`mt-0.5 h-5 w-5 shrink-0 ${isOpen ? 'text-brand-600' : 'text-brand-500/70'}`}
                    aria-hidden="true"
                  />
                  {f.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-brand-600' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <motion.div
                id={panelId}
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
                  {f.a}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
};

export default ProductFAQ;
