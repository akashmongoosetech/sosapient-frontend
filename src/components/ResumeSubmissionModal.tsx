import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowUpRight, Clock, Mail, X } from 'lucide-react';

const HR_EMAIL = 'hrd@sosapient.in';
const WHATSAPP_DISPLAY = '+91 9171102601';
const WHATSAPP_URL = 'https://wa.me/919171102601';

/** Lucide has no brand icons, so the WhatsApp glyph is an inline SVG. */
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ResumeSubmissionModalProps {
  open: boolean;
  onClose: () => void;
}

const ResumeSubmissionModal: React.FC<ResumeSubmissionModalProps> = ({ open, onClose }) => {
  const prefersReducedMotion = useReducedMotion();
  const reduce = !!prefersReducedMotion;
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();

  // Keep the latest onClose without re-running the effects below.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Escape to close + focus management (move focus in, restore on close).
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Lock background scroll without layout shift from the disappearing scrollbar.
  useEffect(() => {
    if (!open) return;
    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      const current = parseFloat(getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${current + scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPaddingRight;
    };
  }, [open]);

  // Keep Tab / Shift+Tab inside the dialog.
  const handlePanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return;
    const panel = panelRef.current;
    if (!panel) return;

    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (e.shiftKey && (active === first || active === panel)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /* ---------------------------------- motion --------------------------------- */

  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
    exit: { opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } },
  };

  const panelVariants: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.18 } },
        exit: { opacity: 0, transition: { duration: 0.12 } },
      }
    : {
        hidden: { opacity: 0, y: 42, scale: 0.94, filter: 'blur(6px)' },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          transition: {
            type: 'spring',
            stiffness: 260,
            damping: 26,
            mass: 0.9,
            staggerChildren: 0.07,
            delayChildren: 0.12,
            filter: { duration: 0.3, ease: 'easeOut' },
          },
        },
        exit: {
          opacity: 0,
          y: 18,
          scale: 0.97,
          filter: 'blur(4px)',
          transition: { duration: 0.18, ease: 'easeIn' },
        },
      };

  const itemVariants: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.18 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      }
    : {
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { type: 'spring', stiffness: 300, damping: 24 },
        },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      };

  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: reduce ? 0 : 0.06 },
    },
    exit: {},
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-md sm:p-6"
          // mousedown (not click) so a text-selection drag that ends on the
          // backdrop doesn't dismiss the dialog.
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            tabIndex={-1}
            onKeyDown={handlePanelKeyDown}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/70 bg-white/95 shadow-[0_40px_100px_-30px_rgba(2,6,23,0.65)] outline-none backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95"
          >
            {/* Animated brand accent bar */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500 bg-[length:200%_100%]"
              animate={reduce ? undefined : { backgroundPositionX: ['0%', '100%', '0%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />

            {/* Ambient glow blobs */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary-500/20 blur-3xl dark:bg-primary-500/25"
              animate={reduce ? undefined : { y: [0, -14, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-secondary-500/20 blur-3xl dark:bg-secondary-500/25"
              animate={reduce ? undefined : { y: [0, 16, 0], x: [0, -12, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Close */}
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close resume submission dialog"
              whileHover={reduce ? undefined : { rotate: 90, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="absolute right-3.5 top-5 z-20 rounded-full bg-white/70 p-2 text-slate-500 ring-1 ring-slate-900/5 backdrop-blur transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-offset-slate-900 sm:right-5"
            >
              <X className="h-4.5 w-4.5" strokeWidth={2.25} aria-hidden="true" />
            </motion.button>

            <div className="relative px-6 pb-7 pt-9 sm:px-9 sm:pb-9 sm:pt-11">
              {/* Header */}
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/20 bg-primary-50/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-700 dark:border-primary-400/25 dark:bg-primary-500/10 dark:text-primary-300">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-500" />
                  </span>
                  We&apos;re hiring
                </span>

                <h2
                  id={titleId}
                  className="mt-4 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[2rem] sm:leading-tight"
                >
                  Ready to join our{' '}
                  <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent">
                    team
                  </span>
                  ?
                </h2>

                <p
                  id={descId}
                  className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[0.95rem]"
                >
                  We&apos;d love to hear from you. Share your resume with our HR team through
                  whichever option feels easiest.
                </p>
              </motion.div>

              {/* Options */}
              <motion.div
                variants={gridVariants}
                className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
              >
                {/* Option 1 — Email */}
                <motion.a
                  variants={itemVariants}
                  href={`mailto:${HR_EMAIL}`}
                  whileHover={reduce ? undefined : { y: -6 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-slate-200/90 bg-white/70 p-6 text-center shadow-sm transition-colors hover:border-primary-500/40 hover:shadow-xl hover:shadow-primary-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-primary-400/40 dark:focus-visible:ring-offset-slate-900"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                    <Mail className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                  </span>

                  <h3 className="relative mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    Send via Email
                  </h3>
                  <p className="relative mt-1 break-all text-sm font-medium text-slate-600 dark:text-slate-300">
                    {HR_EMAIL}
                  </p>

                  <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white dark:bg-white/10 dark:text-slate-200 dark:group-hover:bg-primary-600 dark:group-hover:text-white">
                    Send Email
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </motion.a>

                {/* Option 2 — WhatsApp */}
                <motion.a
                  variants={itemVariants}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={reduce ? undefined : { y: -6 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-slate-200/90 bg-white/70 p-6 text-center shadow-sm transition-colors hover:border-[#25D366]/50 hover:shadow-xl hover:shadow-[#25D366]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/[0.04] dark:focus-visible:ring-offset-slate-900"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#25D366]/12 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/30 transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-110">
                    <WhatsAppIcon className="h-7 w-7" />
                  </span>

                  <h3 className="relative mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    Send via WhatsApp
                  </h3>
                  <p className="relative mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {WHATSAPP_DISPLAY}
                  </p>

                  <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors duration-300 group-hover:bg-[#25D366] group-hover:text-white dark:bg-white/10 dark:text-slate-200 dark:group-hover:bg-[#25D366] dark:group-hover:text-white">
                    Send on WhatsApp
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </motion.a>
              </motion.div>

              {/* Footer note */}
              <motion.p
                variants={itemVariants}
                className="mt-7 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                We usually respond within 24–48 hours.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ResumeSubmissionModal;