import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface ProductCrumb {
  label: string;
  to?: string;
}

/**
 * Breadcrumb trail rendered over the dark product hero
 * (Home → Products → Product Name). The matching BreadcrumbList JSON-LD is
 * emitted separately by SEOSchema / breadcrumbJsonLd in the page head.
 */
const ProductBreadcrumb: React.FC<{ items: ProductCrumb[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
      {items.map((crumb, i) => (
        <li key={crumb.label} className="flex items-center gap-1">
          {i > 0 && (
            <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
          )}
          {crumb.to ? (
            <Link
              to={crumb.to}
              className="inline-flex items-center gap-1.5 rounded text-white/65 transition-colors hover:text-white"
            >
              {i === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
              {crumb.label}
            </Link>
          ) : (
            <span aria-current="page" className="font-semibold text-white">
              {crumb.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default ProductBreadcrumb;
