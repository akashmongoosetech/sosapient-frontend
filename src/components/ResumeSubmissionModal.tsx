import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, X } from 'lucide-react';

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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-gray-900/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 outline-none dark:bg-gray-800 dark:ring-white/10"
          >
            {/* Brand accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary-500 to-secondary-500" aria-hidden="true" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume submission dialog"
              className="absolute right-3 top-4 rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200 sm:right-4"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="mx-auto max-w-md pr-8 text-center sm:pr-0">
                <h2
                  id={titleId}
                  className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl"
                >
                  Ready to Join Our Team?
                </h2>
                <p
                  id={descId}
                  className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base"
                >
                  We'd love to hear from you! Share your resume with our HR team through either of
                  the following options.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Option 1 – Email */}
                <div className="group flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50/60 p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600/40 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900/40 sm:p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-600/10 dark:bg-brand-900/40 dark:text-brand-300 dark:ring-brand-400/20">
                    <Mail className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                    Send via Email
                  </h3>
                  <p className="mt-1 break-all text-sm text-gray-600 dark:text-gray-300">{HR_EMAIL}</p>
                  <a
                    href={`mailto:${HR_EMAIL}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                </div>

                {/* Option 2 – WhatsApp */}
                <div className="group flex flex-col items-center rounded-2xl border border-gray-200 bg-gray-50/60 p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/50 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900/40 sm:p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/10 text-[#1EBE5A] ring-1 ring-[#25D366]/20 dark:bg-[#25D366]/15 dark:text-[#25D366]">
                    <WhatsAppIcon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                    Send via WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{WHATSAPP_DISPLAY}</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1EBE5A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ResumeSubmissionModal;