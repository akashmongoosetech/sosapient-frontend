import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Dashed image placeholder used where a real product screenshot will be
 * dropped in later. Every placeholder carries a stable `data-image-id`
 * (e.g. hrms-dashboard) so a real screenshot can be swapped in without
 * touching the layout: replace this element with an <img> of the same
 * aspect ratio and the surrounding grid stays identical.
 *
 * Rendered with role="img" + aria-label so screen readers announce it as
 * an image (and alt text can be taken from the label when the real image
 * replaces it).
 */
const ProductImagePlaceholder: React.FC<{
  /** Stable identifier, e.g. hrms-dashboard */
  id: string;
  /** Descriptive label — also used as the accessible name */
  label: string;
  className?: string;
}> = ({ id, label, className = '' }) => (
  <div
    data-image-id={id}
    role="img"
    aria-label={`${label} — placeholder, image will be added later`}
    className={`hrms-image-placeholder flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-5 py-8 text-center dark:border-gray-700 dark:bg-gray-800/60 ${className}`}
  >
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/15 dark:bg-brand-900/40 dark:text-brand-300 dark:ring-brand-400/20">
      <ImageIcon className="h-5 w-5" aria-hidden="true" />
    </span>
    <span className="text-sm font-bold leading-snug text-gray-800 dark:text-gray-100">
      {label}
    </span>
    <small className="text-xs text-gray-500 dark:text-gray-400">
      Image will be added later
    </small>
  </div>
);

export default ProductImagePlaceholder;
