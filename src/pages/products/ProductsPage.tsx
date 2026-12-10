import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Package, Sparkles } from 'lucide-react';
import {
  PRODUCTS, PRODUCT_INDUSTRIES, PRODUCT_APPROACH
} from '../../data/products';
import { serviceIcon } from '../../components/services/ServiceCard';
import ProductCard from '../../components/products/ProductCard';
import ProductWhyUs from '../../components/products/ProductWhyUs';
import ProductCTA from '../../components/products/ProductCTA';
import ProductBreadcrumb from '../../components/products/ProductBreadcrumb';
import { SectionShell, fadeUp, RevealFailsafe } from '../../components/products/ProductSection';
import SEOSchema from '../../components/seo/SEOSchema';
import { siteUrl } from '../../utils/blog';

const PAGE_URL = `${siteUrl()}/products`;
const SEO_TITLE = 'Software Products | HRMS, CRM, ERP & Business Platforms | SoSapient';
const SEO_DESCRIPTION =
  "Explore SoSapient's software products — HRMS, custom CRM, enterprise ERP, real estate CRM, healthcare management, LMS, inventory and project management platforms.";

/** Marketplace-style hero visual: a browser window with all 8 products. */
const ProductShelf: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 26 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.15 }}
    className="relative"
  >
    {/* Floating chips */}
    <span className="absolute -left-3 top-6 z-10 hidden items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur md:inline-flex">
      <Package className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
      8 software products
    </span>
    <span className="absolute -right-3 bottom-10 z-10 hidden items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur md:inline-flex">
      <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
      Configured to your workflow
    </span>

    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-2xl shadow-brand-950/50 backdrop-blur-xl">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/10 px-2.5 py-1 text-center text-[11px] font-semibold text-gray-300">
          sosapient.in/products
        </span>
      </div>

      {/* Product tiles */}
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:gap-3 sm:p-4">
        {PRODUCTS.map((p, i) => {
          const Icon = serviceIcon(p.icon);
          return (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.05 }}
            >
              <Link
                to={`/products/${p.slug}`}
                className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-2.5 transition-all duration-300 hover:border-brand-400/50 hover:bg-white/[0.12] sm:gap-3 sm:p-3"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${p.gradient} text-white shadow-md sm:h-10 sm:w-10`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-white sm:text-sm">
                    {p.shortName}
                  </span>
                  <span className="hidden truncate text-[11px] text-gray-400 sm:block">
                    {p.tagline}
                  </span>
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </motion.div>
);

const ProductsPage: React.FC = () => (
  <>
    <RevealFailsafe />
    <Helmet>
      <title>{SEO_TITLE}</title>
      <meta name="description" content={SEO_DESCRIPTION} />
      <meta
        name="keywords"
        content="Software Products, HRMS Software, Custom CRM Software, Enterprise ERP, Real Estate CRM, Healthcare Management Software, Learning Management System, Inventory Management Software, Project Management Software"
      />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={PAGE_URL} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={SEO_TITLE} />
      <meta property="og:description" content={SEO_DESCRIPTION} />
      <meta property="og:url" content={PAGE_URL} />
      <meta property="og:site_name" content="SoSapient" />
      <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
      <meta property="og:image:alt" content="SoSapient — Software Products" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SEO_TITLE} />
      <meta name="twitter:description" content={SEO_DESCRIPTION} />
      <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
      <meta name="twitter:image:alt" content="SoSapient — Software Products" />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'SoSapient Software Products',
          description: SEO_DESCRIPTION,
          url: PAGE_URL,
          itemListElement: PRODUCTS.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.name,
            url: `${siteUrl()}/products/${p.slug}`
          }))
        })}
      </script>
    </Helmet>

    <SEOSchema
      pageType="products"
      pageUrl={PAGE_URL}
      pageTitle={SEO_TITLE}
      pageDescription={SEO_DESCRIPTION}
      breadcrumbItems={[
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: PAGE_URL }
      ]}
    />

    {/* ============ Hero ============ */}
    <div className="relative overflow-hidden bg-gray-950">
      <span
        className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="absolute -right-32 top-1/3 h-[26rem] w-[26rem] rounded-full bg-indigo-600/25 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
        <ProductBreadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200 ring-1 ring-white/15"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Product Suite · {PRODUCTS.length} platforms
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Powerful Software Solutions Built for{' '}
              <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-indigo-300 bg-clip-text text-transparent">
                Modern Businesses
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              Discover intelligent, scalable, and business-focused software solutions designed to
              simplify operations, improve productivity, and accelerate business growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#products"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-900/50 transition hover:from-brand-500 hover:to-brand-400"
              >
                Explore Our Products
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Talk to Our Experts
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-gray-400 sm:text-sm"
            >
              {['Modular rollout', 'Role-based access', 'API integrations'].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <ProductShelf />
        </div>
      </div>
    </div>

    {/* ============ Products grid ============ */}
    <SectionShell
      id="products"
      eyebrow="Product marketplace"
      title="Explore Our Products"
      subtitle="Eight focused platforms — pick the one that fits your operations, or combine them into a connected suite."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PRODUCTS.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>

      <motion.p {...fadeUp} className="mt-10 text-center text-gray-600 dark:text-gray-400">
        Not sure which product fits?{' '}
        <Link
          to="/contact"
          className="font-semibold text-brand-700 underline-offset-2 hover:underline dark:text-brand-300"
        >
          Talk to our experts
        </Link>{' '}
        — we will point you to the right one.
      </motion.p>
    </SectionShell>

    {/* ============ Why choose ============ */}
    <ProductWhyUs
      title="Why Choose SoSapient Products?"
      subtitle="Business-focused software built to fit how your team actually works."
    />

    {/* ============ Industries ============ */}
    <SectionShell
      eyebrow="Industries"
      title="Industries We Serve"
      subtitle="Our products deliver value wherever operations, people and data need to stay in sync."
      tinted
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCT_INDUSTRIES.map((ind, i) => {
          const Icon = serviceIcon(ind.icon);
          return (
            <motion.div
              key={ind.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 4) * 0.05 }}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/25 hover:shadow-xl hover:shadow-brand-900/5 dark:border-gray-700/70 dark:bg-gray-800"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/15 transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-800 group-hover:text-white group-hover:ring-0 dark:bg-brand-900/40 dark:text-brand-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-gray-900 dark:text-white">
                {ind.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{ind.text}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>

    {/* ============ Development approach ============ */}
    <SectionShell
      eyebrow="Our approach"
      title="Our Development Approach"
      subtitle="A proven path from business requirements to a system your team relies on every day."
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_APPROACH.map((step, i) => (
          <motion.li
            key={step.step}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: (i % 3) * 0.07 }}
            className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
          >
            <span
              className="absolute right-4 top-2 font-display text-6xl font-extrabold text-brand-50 dark:text-brand-900/40"
              aria-hidden="true"
            >
              {step.step}
            </span>
            <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-sm font-extrabold text-white shadow-md shadow-brand-900/30">
              {step.step}
            </span>
            <h3 className="relative mt-4 font-display text-base font-bold text-gray-900 dark:text-white">
              {step.title}
            </h3>
            <p className="relative mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {step.text}
            </p>
          </motion.li>
        ))}
      </ol>
    </SectionShell>

    {/* ============ Final CTA ============ */}
    <ProductCTA
      title="Let's Build the Right Software for Your Business"
      description="Whether you need a ready-to-use solution or custom business software, our team can help you find the right technology."
      primaryLabel="Discuss Your Requirements"
      secondaryLabel="Contact Us"
    />
  </>
);

export default ProductsPage;
