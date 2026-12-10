import React from 'react';
import { motion } from 'framer-motion';

/**
 * Shared layout primitives for the Products section.
 * The product pages use their own visual language (Sora display type, brand
 * purple #5727B2, pill eyebrows, glass/dark bands) so they read as premium
 * SaaS landing pages rather than copies of the service pages — while still
 * reusing the same motion conventions as the rest of the site.
 */

export const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
  /**
   * Marker for <RevealFailsafe /> below. React renders it as a plain
   * data-reveal attribute; framer-motion forwards it to the DOM untouched.
   */
  'data-reveal': '1'
};

/**
 * Scroll-reveal safety net for the products pages.
 *
 * The reveals above start at `opacity: 0` and only run once framer-motion's
 * IntersectionObserver reports the element in view. If that observation is
 * ever missed — the observer attaching late, fast or programmatic scrolling,
 * a restored scroll position, an embedded webview quirk — the section would
 * stay invisible forever and the page reads as blank.
 *
 * This watcher sweeps every `[data-reveal]` target on an interval and, when
 * one has sat inside the viewport for longer than the grace period while still
 * reporting `opacity: 0`, forces the final visible state. Elements that
 * animate normally are never touched: they stop reporting `opacity: 0` within
 * a frame or two of entering view. Mounted once per products page.
 */
export const RevealFailsafe: React.FC = () => {
  React.useEffect(() => {
    const TICK_MS = 400;
    const GRACE_MS = 700;
    const firstSeen = new WeakMap<Element, number>();

    const sweep = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.style.opacity !== '0') {
          // framer-motion is animating (or already finished) — leave it alone.
          firstSeen.delete(el);
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.height <= 0 || rect.bottom <= 0 || rect.top >= vh) {
          // Out of view (or hidden, e.g. a collapsed panel): fresh grace later.
          firstSeen.delete(el);
          return;
        }
        const now = performance.now();
        const since = firstSeen.get(el);
        if (since === undefined) {
          firstSeen.set(el, now);
          return;
        }
        if (now - since >= GRACE_MS) {
          // Still hidden after the grace period — the reveal was missed.
          el.style.opacity = '1';
          el.style.transform = 'none';
          firstSeen.delete(el);
        }
      });
    };

    sweep();
    const timer = window.setInterval(sweep, TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  return null;
};

export const SectionShell: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  children: React.ReactNode;
  /** Alternating background so consecutive sections stay visually distinct. */
  tinted?: boolean;
  /** Dark band variant (used for the "Why Choose" section). */
  dark?: boolean;
  id?: string;
}> = ({ eyebrow, title, subtitle, children, tinted = false, dark = false, id }) => (
  <section
    id={id}
    className={`scroll-mt-24 py-14 sm:py-20 ${
      dark
        ? 'bg-gray-950'
        : tinted
          ? 'bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-800/60 dark:via-gray-900 dark:to-gray-800/60'
          : 'bg-white dark:bg-gray-900'
    }`}
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
        {eyebrow && (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
              dark
                ? 'bg-white/10 text-brand-200 ring-1 ring-white/15'
                : 'bg-brand-50 text-brand-700 ring-1 ring-brand-600/15 dark:bg-brand-900/40 dark:text-brand-300 dark:ring-brand-400/20'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-brand-300' : 'bg-brand-600'}`} aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2
          className={`mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
            dark ? 'text-white' : 'text-gray-900 dark:text-white'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-3 text-base sm:text-lg ${dark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
            {subtitle}
          </p>
        )}
      </motion.div>
      {children}
    </div>
  </section>
);

export default SectionShell;
