import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { fadeUp } from './ProductSection';

/**
 * Closing CTA band — brand gradient on the ink background with soft glow
 * orbs. Used at the bottom of /products and every product detail page.
 */
const ProductCTA: React.FC<{
  title: React.ReactNode;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  /** Optional appended description line (HRMS page). */
  extraDescription?: string;
  /** Optional highlight chips shown under the description (HRMS page). */
  highlights?: string[];
  /** Optional closing tagline (HRMS page). */
  tagline?: string;
  /** Optional note under the tagline (HRMS page). */
  note?: string;
}> = ({
  title,
  description,
  primaryLabel = 'Discuss Your Requirements',
  primaryTo = '/contact',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
  extraDescription,
  highlights,
  tagline,
  note
}) => (
  <section className="bg-white px-4 pb-16 pt-4 dark:bg-gray-900 sm:px-6 lg:px-8">
    <motion.div
      {...fadeUp}
      className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-14 text-center sm:px-12 sm:py-16"
    >
      {/* glow orbs */}
      <span
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:18px_18px]"
        aria-hidden="true"
      />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200 ring-1 ring-white/15">
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          Let&apos;s talk
        </span>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">{description}</p>

        {extraDescription && (
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            {extraDescription}
          </p>
        )}

        {highlights && highlights.length > 0 && (
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2.5">
            {highlights.map((h) => (
              <li
                key={h}
                className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white ring-1 ring-white/15"
              >
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to={primaryTo}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-900/40 transition hover:from-brand-500 hover:to-brand-400"
          >
            {primaryLabel}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            to={secondaryTo}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            {secondaryLabel}
          </Link>
        </div>

        {tagline && (
          <p className="mt-8 font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
            {tagline}
          </p>
        )}
        {note && (
          <p className="mt-2 text-sm font-semibold text-brand-200">{note}</p>
        )}
      </div>
    </motion.div>
  </section>
);

export default ProductCTA;
