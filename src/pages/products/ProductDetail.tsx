import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Check, Layers, Plug } from 'lucide-react';
import {
  productBySlug,
  type Product,
  type ProductHeroLayout
} from '../../data/products';
import { productExtension, type HrmsExtension } from '../../data/hrms-extensions';
import { serviceIcon } from '../../components/services/ServiceCard';
import ProductDashboardMockup from '../../components/products/ProductMockup';
import ProductCard from '../../components/products/ProductCard';
import ProductFAQ from '../../components/products/ProductFAQ';
import ProductCTA from '../../components/products/ProductCTA';
import ProductWhyUs from '../../components/products/ProductWhyUs';
import ProductBreadcrumb from '../../components/products/ProductBreadcrumb';
import ProductImagePlaceholder from '../../components/products/ProductImagePlaceholder';
import HrmsShowcase from '../../components/products/HrmsShowcase';
import { SectionShell, fadeUp, RevealFailsafe } from '../../components/products/ProductSection';
import SEOSchema from '../../components/seo/SEOSchema';
import { siteUrl } from '../../utils/blog';

type SectionKey = 'overview' | 'features' | 'benefits' | 'how' | 'usecases' | 'integrations';

/**
 * Section ordering rotates with the hero layout so the eight product pages
 * do not read as one template repeated eight times, while every page still
 * contains the full section set.
 */
const SECTION_ORDER: Record<ProductHeroLayout, SectionKey[]> = {
  split: ['overview', 'features', 'benefits', 'how', 'usecases', 'integrations'],
  'split-reverse': ['overview', 'benefits', 'features', 'how', 'usecases', 'integrations'],
  centered: ['overview', 'features', 'how', 'benefits', 'integrations', 'usecases'],
  bento: ['overview', 'features', 'usecases', 'how', 'benefits', 'integrations']
};

/* ------------------------------- Hero ---------------------------------- */

const HeroVisual: React.FC<{ product: Product }> = ({ product }) => {
  const kpis = product.mockup.kpis;
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      className="relative"
    >
      <ProductDashboardMockup
        config={product.mockup}
        label={product.name}
        gradient={product.gradient}
      />
      {kpis[0] && (
        <span className="absolute -bottom-5 left-2 hidden items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur lg:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          {kpis[0].label}: {kpis[0].value}
        </span>
      )}
      {kpis[1] && (
        <span className="absolute -right-2 -top-5 hidden items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur md:inline-flex">
          <Layers className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
          {kpis[1].label}: {kpis[1].value}
        </span>
      )}
    </motion.div>
  );
};

const ProductHero: React.FC<{ product: Product }> = ({ product }) => {
  const Icon = serviceIcon(product.icon);
  const chips = product.useCases.slice(0, 3);
  const centered = product.heroLayout === 'centered';
  const reversed = product.heroLayout === 'split-reverse';

  const content = (
    <div>
      <motion.span
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/15"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {product.shortName} · Product
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-5 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
      >
        {product.heroHeading}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg"
      >
        {product.heroDescription}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.24 }}
        className={`mt-8 flex flex-col gap-3 sm:flex-row${centered ? ' justify-center' : ''}`}
      >
        <Link
          to="/contact"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-900/50 transition hover:from-brand-500 hover:to-brand-400"
        >
          Discuss Your Requirements
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <a
          href="#features"
          className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
        >
          View Features
        </a>
      </motion.div>

      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.32 }}
        className={`mt-7 flex flex-wrap gap-2${centered ? ' justify-center' : ''}`}
      >
        {chips.map((c) => (
          <li
            key={c}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-gray-300"
          >
            {c}
          </li>
        ))}
      </motion.ul>
    </div>
  );

  const visual =
    product.heroLayout === 'bento' ? (
      <div>
        <HeroVisual product={product} />
        <div className="mt-5 grid grid-cols-2 gap-3">
          {product.features.slice(0, 2).map((f) => {
            const FIcon = serviceIcon(f.icon);
            return (
              <div
                key={f.title}
                className="rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur"
              >
                <FIcon className="h-4 w-4 text-brand-300" aria-hidden="true" />
                <p className="mt-1.5 truncate text-xs font-bold text-white">{f.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-gray-400">
                  {f.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    ) : (
      <HeroVisual product={product} />
    );

  return (
    <div className="relative overflow-hidden bg-gray-950">
      <span
        className={`absolute -left-40 -top-40 h-[26rem] w-[26rem] rounded-full bg-gradient-to-br blur-3xl ${product.gradient} opacity-30`}
        aria-hidden="true"
      />
      <span
        className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-indigo-600/25 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
        <ProductBreadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products' },
            { label: product.name }
          ]}
        />

        {centered ? (
          <>
            <div className="mx-auto max-w-3xl text-center [&>*]:mx-auto">{content}</div>
            <div className="mx-auto mt-12 max-w-5xl">
              <HeroVisual product={product} />
            </div>
          </>
        ) : (
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {reversed ? (
              <>
                {visual}
                {content}
              </>
            ) : (
              <>
                {content}
                {visual}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------------------- Section renderers -------------------------- */

const OverviewSection: React.FC<{ product: Product; tinted: boolean; ext?: HrmsExtension }> = ({
  product,
  tinted,
  ext
}) => (
  <SectionShell
    eyebrow="Overview"
    title={`${product.name} Overview`}
    tinted={tinted}
  >
    <div className="mx-auto max-w-3xl space-y-4">
      {product.overview.map((para, i) => (
        <motion.p
          key={i}
          {...fadeUp}
          className={
            i === 0
              ? 'text-lg leading-relaxed text-gray-800 dark:text-gray-100'
              : 'leading-relaxed text-gray-600 dark:text-gray-300'
          }
        >
          {para}
        </motion.p>
      ))}

      {ext && (
        <>
          <motion.h3
            {...fadeUp}
            className="pt-4 font-display text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-2xl"
          >
            {ext.leadTitle}
          </motion.h3>
          {ext.intro.map((para, i) => (
            <motion.p
              key={`intro-${i}`}
              {...fadeUp}
              className="leading-relaxed text-gray-600 dark:text-gray-300"
            >
              {para}
            </motion.p>
          ))}

          <motion.div {...fadeUp} className="pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Key Highlights
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {ext.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 rounded-xl border border-gray-100 bg-white px-3.5 py-2.5 text-sm font-medium leading-snug text-gray-800 shadow-sm dark:border-gray-700/70 dark:bg-gray-800 dark:text-gray-100"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="pt-4">
            <ProductImagePlaceholder
              id="hrms-overview"
              label="SoSapient HRMS Dashboard Overview"
              className="aspect-video"
            />
          </motion.div>
        </>
      )}
    </div>
  </SectionShell>
);

const FeaturesSection: React.FC<{ product: Product; tinted: boolean }> = ({ product, tinted }) => {
  const { features, featureStyle } = product;

  /* Split layout: sticky module breakdown + feature rows */
  if (featureStyle === 'split') {
    return (
      <SectionShell
        id="features"
        eyebrow="Capabilities"
        title={`Key Features of ${product.shortName}`}
        subtitle="Every module works on the same data — start with what you need and switch the rest on later."
        tinted={tinted}
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-10">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-gray-950 p-6 text-white shadow-xl shadow-brand-900/20 lg:sticky lg:top-24 lg:self-start"
          >
            <span
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-400/30 blur-2xl"
              aria-hidden="true"
            />
            <p className="relative text-xs font-bold uppercase tracking-wider text-brand-200">
              Module breakdown
            </p>
            <p className="relative mt-2 font-display text-xl font-extrabold">
              {features.length} modules included
            </p>
            <ol className="relative mt-4 space-y-2">
              {features.map((f, i) => (
                <li key={f.title} className="flex items-start gap-2.5 text-sm text-brand-100/90">
                  <span className="font-bold text-brand-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{f.title}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => {
              const FIcon = serviceIcon(f.icon);
              return (
                <motion.div
                  key={f.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: (i % 2) * 0.05 }}
                  className="flex gap-3.5 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/15 dark:bg-brand-900/40 dark:text-brand-300">
                    <FIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-gray-900 dark:text-white">
                      {f.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {f.text}
                    </span>
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionShell>
    );
  }

  /* Bento layout: one hero card + supporting cards */
  if (featureStyle === 'bento') {
    const [first, ...rest] = features;
    const FirstIcon = serviceIcon(first.icon);
    return (
      <SectionShell
        id="features"
        eyebrow="Capabilities"
        title={`Key Features of ${product.shortName}`}
        tinted={tinted}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 p-6 text-white shadow-xl shadow-brand-900/25 sm:col-span-2"
          >
            <span
              className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <FirstIcon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="relative mt-4 font-display text-xl font-bold">{first.title}</h3>
            <p className="relative mt-2 max-w-md text-sm leading-relaxed text-brand-100">
              {first.text}
            </p>
            <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold ring-1 ring-white/25">
              Core module
            </span>
          </motion.div>

          {rest.map((f, i) => {
            const FIcon = serviceIcon(f.icon);
            return (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: (i % 3) * 0.05 }}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/25 hover:shadow-lg hover:shadow-brand-900/5 dark:border-gray-700/70 dark:bg-gray-800"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-600/15 transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-brand-800 group-hover:text-white group-hover:ring-0 dark:bg-brand-900/40 dark:text-brand-300">
                  <FIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-base font-bold text-gray-900 dark:text-white">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {f.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </SectionShell>
    );
  }

  /* Grid layout: equal feature cards */
  return (
    <SectionShell
      id="features"
      eyebrow="Capabilities"
      title={`Key Features of ${product.shortName}`}
      tinted={tinted}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const FIcon = serviceIcon(f.icon);
          return (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.05 }}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/25 hover:shadow-lg hover:shadow-brand-900/5 dark:border-gray-700/70 dark:bg-gray-800"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/30 transition-transform group-hover:scale-105">
                <FIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-gray-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {f.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
};

const BenefitsSection: React.FC<{ product: Product; tinted: boolean }> = ({ product, tinted }) => (
  <SectionShell
    eyebrow="Benefits"
    title={`Benefits of ${product.shortName}`}
    subtitle="What changes once the platform is running."
    tinted={tinted}
  >
    <div className="grid gap-4 sm:grid-cols-2">
      {product.benefits.map((b, i) => (
        <motion.div
          key={b}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: (i % 2) * 0.05 }}
          className="flex items-start gap-3.5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-md shadow-brand-900/30">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-medium leading-relaxed text-gray-800 dark:text-gray-100">
            {b}
          </span>
        </motion.div>
      ))}
    </div>
  </SectionShell>
);

const HowItWorksSection: React.FC<{ product: Product; tinted: boolean }> = ({ product, tinted }) => (
  <SectionShell
    eyebrow="How it works"
    title={`How ${product.shortName} Is Delivered`}
    subtitle="From first workshop to a system your team relies on daily."
    tinted={tinted}
  >
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {product.howItWorks.map((step, i) => (
        <motion.li
          key={step.step}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: (i % 5) * 0.06 }}
          className="relative rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 font-display text-sm font-extrabold text-white shadow-md shadow-brand-900/30">
            {step.step}
          </span>
          <h3 className="mt-3.5 font-display text-sm font-bold leading-snug text-gray-900 dark:text-white">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {step.text}
          </p>
          {i < product.howItWorks.length - 1 && (
            <ArrowRight
              className="absolute -right-3.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-brand-300 lg:block"
              aria-hidden="true"
            />
          )}
        </motion.li>
      ))}
    </ol>
  </SectionShell>
);

const UseCasesSection: React.FC<{ product: Product; tinted: boolean }> = ({ product, tinted }) => (
  <SectionShell
    eyebrow="Use cases"
    title="Where This Product Helps"
    tinted={tinted}
  >
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
        {product.useCases.map((u, i) => (
          <motion.div
            key={u}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: (i % 2) * 0.05 }}
            className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-700/70 dark:bg-gray-800"
          >
            <Check
              className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400"
              aria-hidden="true"
            />
            <span className="text-sm font-medium leading-relaxed text-gray-700 dark:text-gray-200">
              {u}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        {...fadeUp}
        className="relative overflow-hidden rounded-3xl bg-gray-950 p-6 text-white"
      >
        <span
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-600/40 blur-2xl"
          aria-hidden="true"
        />
        <p className="relative text-xs font-bold uppercase tracking-wider text-brand-300">
          Industries
        </p>
        <h3 className="relative mt-2 font-display text-lg font-bold">
          Built for teams like yours
        </h3>
        <ul className="relative mt-4 space-y-2.5">
          {product.industries.map((ind) => (
            <li key={ind} className="flex items-center gap-2.5 text-sm text-gray-300">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                <Building2 className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              </span>
              {ind}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </SectionShell>
);

const IntegrationsSection: React.FC<{ product: Product; tinted: boolean }> = ({ product, tinted }) => (
  <SectionShell
    eyebrow="Integrations"
    title="Connects With Your Existing Tools"
    subtitle="The platform plugs into the systems you already run — no rip and replace."
    tinted={tinted}
  >
    <div className="flex flex-wrap justify-center gap-3">
      {(product.integrations || []).map((x, i) => (
        <motion.span
          key={x}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: (i % 4) * 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-600/30 hover:text-brand-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        >
          <Plug className="h-4 w-4 text-brand-600 dark:text-brand-400" aria-hidden="true" />
          {x}
        </motion.span>
      ))}
    </div>
  </SectionShell>
);

/* -------------------------------- Page --------------------------------- */

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug(slug) : undefined;

  if (!product) {
    return (
      <>
        <Helmet>
          <title>Product not found | SoSapient</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Product not found</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            The product you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700"
          >
            View all products
          </Link>
        </div>
      </>
    );
  }

  const canonical = `${siteUrl()}/products/${product.slug}`;
  const ext = productExtension(product.slug);

  const order = SECTION_ORDER[product.heroLayout].filter(
    (key) => key !== 'integrations' || (product.integrations?.length ?? 0) > 0
  );

  const renderSection = (key: SectionKey, tinted: boolean): React.ReactElement => {
    switch (key) {
      case 'overview':
        return <OverviewSection key={key} product={product} tinted={tinted} ext={ext} />;
      case 'features':
        return <FeaturesSection key={key} product={product} tinted={tinted} />;
      case 'benefits':
        return <BenefitsSection key={key} product={product} tinted={tinted} />;
      case 'how':
        return <HowItWorksSection key={key} product={product} tinted={tinted} />;
      case 'usecases':
        return <UseCasesSection key={key} product={product} tinted={tinted} />;
      case 'integrations':
        return <IntegrationsSection key={key} product={product} tinted={tinted} />;
    }
  };

  const related = product.related
    .map((s) => productBySlug(s))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <RevealFailsafe />
      <Helmet>
        <title>{product.seoTitle}</title>
        <meta name="description" content={product.seoDescription} />
        <meta name="keywords" content={product.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content={product.seoTitle} />
        <meta property="og:description" content={product.seoDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content={`SoSapient — ${product.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={product.seoTitle} />
        <meta name="twitter:description" content={product.seoDescription} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta name="twitter:image:alt" content={`SoSapient — ${product.name}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.seoDescription,
            url: canonical,
            category: 'Business Software',
            brand: {
              '@type': 'Organization',
              name: 'SoSapient',
              url: siteUrl()
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: product.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          })}
        </script>
      </Helmet>

      <SEOSchema
        pageType="product"
        pageUrl={canonical}
        pageTitle={product.seoTitle}
        pageDescription={product.seoDescription}
        breadcrumbItems={[
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl()}/products` },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonical }
        ]}
      />

      <ProductHero product={product} />

      {order.map((key, i) => (
        <React.Fragment key={key}>
          {renderSection(key, i % 2 === 1)}
          {ext && key === 'features' && (
            <HrmsShowcase ext={ext} startTinted={i % 2 === 0} />
          )}
        </React.Fragment>
      ))}

      <ProductWhyUs
        title={`Why Choose SoSapient for ${product.shortName}?`}
        subtitle="The same principles behind every product we ship."
      />

      <ProductFAQ faqs={product.faqs} idPrefix={`${product.slug}-faq`} />

      {related.length > 0 && (
        <SectionShell
          eyebrow="Keep exploring"
          title="Related Products"
          subtitle="Other platforms teams combine with this one."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} compact />
            ))}
          </div>
        </SectionShell>
      )}

      <ProductCTA
        title={`Ready to Implement ${product.shortName}?`}
        description="Tell us how your team works today — we will show you how this platform fits, configured around your process."
        primaryLabel="Discuss Your Requirements"
        secondaryLabel="Contact Us"
        extraDescription={ext?.cta.description}
        highlights={ext?.cta.highlights}
        tagline={ext?.cta.tagline}
        note={ext?.cta.note}
      />
    </>
  );
};

export default ProductDetail;
