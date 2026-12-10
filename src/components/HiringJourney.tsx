import React, { useMemo } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  MessageCircle,
  UserCheck,
  Code2,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

/**
 * "How Your Journey Begins" — hiring-process section for the Careers page.
 *
 * Layout
 *  - lg+      : four balanced columns joined by a horizontal progress line
 *  - md       : two columns; the line joins the two steps in each row
 *  - < md     : vertical timeline with a rail on the left
 *
 * Motion uses framer-motion (already used across the page). When the visitor
 * prefers reduced motion every variant collapses to a static state and the CSS
 * hover movement is switched off via `motion-reduce:` utilities.
 */

interface HiringStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const HIRING_STEPS: HiringStep[] = [
  {
    number: '01',
    title: 'Get to Know Each Other',
    description:
      "We start with a friendly conversation about your background, experience, interests, and what you're looking for in your next opportunity.",
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Meet the Team',
    description:
      'Connect with our HR team and the relevant team members to discuss the role, our work culture, and how your experience aligns with the opportunity.',
    icon: UserCheck,
  },
  {
    number: '03',
    title: 'Show Your Expertise',
    description:
      "Share your skills through a role-specific discussion, practical assignment, or technical evaluation that reflects the kind of work you'll do with us.",
    icon: Code2,
  },
  {
    number: '04',
    title: "Let's Build Together",
    description:
      "If it's a great match, we'll share the offer details, discuss your joining date, and guide you through the next steps to becoming part of SoSapient.",
    icon: Rocket,
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.25 } as const;

const HiringJourney: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const variants = useMemo(() => {
    if (reduceMotion) {
      const still: Variants = { hidden: { opacity: 1 }, show: { opacity: 1 } };
      const stillLine: Variants = { hidden: { scaleX: 1, scaleY: 1 }, show: { scaleX: 1, scaleY: 1 } };
      return { stagger: still, item: still, step: still, fade: still, lineX: stillLine, lineY: stillLine };
    }

    const stagger: Variants = {
      hidden: {},
      show: { transition: { staggerChildren: 0.12 } },
    };
    const item: Variants = {
      hidden: { opacity: 0, y: 20 },
      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    };
    const step: Variants = {
      hidden: { opacity: 0, y: 28 },
      show: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: 0.1 + i * 0.14, ease: EASE },
      }),
    };
    const fade: Variants = {
      hidden: { opacity: 0, y: 12 },
      show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
    };
    const lineX: Variants = {
      hidden: { scaleX: 0 },
      show: (i: number) => ({
        scaleX: 1,
        transition: { duration: 0.9, delay: 0.45 + i * 0.14, ease: 'easeInOut' },
      }),
    };
    const lineY: Variants = {
      hidden: { scaleY: 0 },
      show: (i: number) => ({
        scaleY: 1,
        transition: { duration: 0.7, delay: 0.35 + i * 0.1, ease: 'easeInOut' },
      }),
    };
    return { stagger, item, step, fade, lineX, lineY };
  }, [reduceMotion]);

  return (
    <section
      id="hiring-process"
      aria-labelledby="hiring-process-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-brand-50/50 to-white py-16 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 lg:py-24"
    >
      {/* Decorative background — purely visual, never interactive */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-60 dark:opacity-25"
          style={{
            backgroundImage: 'radial-gradient(rgba(87, 39, 178, 0.14) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            WebkitMaskImage: 'radial-gradient(ellipse at top, black 0%, transparent 65%)',
            maskImage: 'radial-gradient(ellipse at top, black 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading block — label, title, subtitle and description stagger in */}
        <motion.div
          variants={variants.stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-20"
        >
          <motion.span
            variants={variants.item}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700 dark:border-brand-500/30 dark:bg-brand-900/30 dark:text-brand-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-300" aria-hidden="true" />
            Our Hiring Process
          </motion.span>
          <motion.h2
            id="hiring-process-heading"
            variants={variants.item}
            className="mb-3 mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white lg:text-5xl"
          >
            How Your Journey Begins
          </motion.h2>
          <motion.p
            variants={variants.item}
            className="mb-4 text-lg font-semibold text-brand-600 dark:text-brand-300 sm:text-xl"
          >
            A Simple, Transparent Hiring Journey
          </motion.p>
          <motion.p
            variants={variants.item}
            className="text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg"
          >
            We believe great hiring starts with great conversations. Our process is designed to
            understand your strengths, explore your potential, and help you discover whether
            SoSapient is the right place to grow.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <ol role="list" className="grid gap-x-8 gap-y-8 md:grid-cols-2 md:gap-y-12 lg:grid-cols-4">
          {HIRING_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === HIRING_STEPS.length - 1;
            // md = 2 columns, so only the first step of each row gets a connector;
            // lg = 4 columns, so every step except the last does.
            const connectorVisibility = index % 2 === 0 ? 'hidden md:block' : 'hidden lg:block';

            return (
              <motion.li
                key={step.title}
                custom={index}
                variants={variants.step}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className="group relative flex flex-col pl-[4.5rem] md:pl-0"
              >
                {/* Mobile vertical rail */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-6 left-[27px] top-16 w-0.5 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-900/60 md:hidden"
                  >
                    <motion.span
                      custom={index}
                      variants={variants.lineY}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="block h-full w-full origin-top bg-gradient-to-b from-brand-600 to-brand-300"
                    />
                  </span>
                )}

                {/* Icon node + horizontal connector (md and up) */}
                <div className="absolute left-0 top-0 flex items-center md:static md:mb-6 md:w-full">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand-200 bg-white text-brand-600 shadow-sm shadow-brand-600/10 transition-colors duration-300 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white motion-reduce:transition-none dark:border-brand-500/30 dark:bg-gray-800 dark:text-brand-300 dark:group-hover:border-brand-500 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                    <Icon
                      className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-[1.25rem] border border-brand-500/0 transition-colors duration-300 group-hover:border-brand-500/30"
                    />
                  </div>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`${connectorVisibility} -mr-5 ml-3 h-0.5 flex-1 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-900/60`}
                    >
                      <motion.span
                        custom={index}
                        variants={variants.lineX}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="block h-full w-full origin-left bg-gradient-to-r from-brand-600 to-brand-300"
                      />
                    </span>
                  )}
                </div>

                {/* Card — hover transforms live on this plain div so they never
                    fight framer-motion's inline transform on the <li>. */}
                <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-900/5 transition-[transform,box-shadow,border-color] duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-brand-300 group-hover:shadow-xl group-hover:shadow-brand-600/15 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 dark:border-gray-700 dark:bg-gray-800/70 dark:group-hover:border-brand-500/60">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 to-brand-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-500/5 transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:bg-brand-400/10"
                  />

                  <div className="relative mb-5">
                    <span
                      aria-hidden="true"
                      className="block origin-left bg-gradient-to-b from-brand-500 to-brand-200 bg-clip-text text-5xl font-extrabold leading-none tracking-tight text-transparent tabular-nums transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:from-brand-300 dark:to-brand-700 lg:text-6xl"
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-0.5 w-8 rounded-full bg-brand-500 transition-all duration-300 group-hover:w-16 motion-reduce:transition-none"
                    />
                  </div>

                  <h3 className="relative mb-2 text-lg font-bold leading-snug text-gray-900 dark:text-white">
                    <span className="sr-only">Step {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="relative text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Our Promise */}
        <motion.div
          variants={variants.fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mt-14 max-w-4xl lg:mt-20"
        >
          <div className="relative overflow-hidden rounded-3xl border border-brand-200/70 bg-gradient-to-br from-brand-50 via-white to-brand-50/60 p-6 shadow-lg shadow-brand-600/5 dark:border-brand-500/20 dark:from-brand-900/30 dark:via-gray-900 dark:to-brand-900/20 sm:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-brand-400/10 blur-2xl"
            />
            <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/30 sm:h-16 sm:w-16">
                <ShieldCheck className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
              </div>
              <div>
                <h3 className="mb-1.5 text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
                  Our Promise
                </h3>
                <p className="text-base font-medium leading-relaxed text-gray-700 dark:text-gray-200 sm:text-lg">
                  Clear communication, meaningful conversations, and respect for your time at every stage.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HiringJourney;