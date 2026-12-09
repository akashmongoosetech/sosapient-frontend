import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Building2, CheckCircle2, ChevronDown } from 'lucide-react';
import { LocationPage as LocationPageData, locationBySlug } from '../data/locations';
import { serviceBySlug } from '../data/services';
import { siteUrl } from '../utils/blog';

/**
 * Shared template for the local landing pages (/it-company-indore, …).
 * Content comes from src/data/locations.ts; routes are declared
 * individually in App.tsx so no catch-all shadows NotFound.
 */

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => (
  <details className="group rounded-xl border border-gray-100 bg-white px-5 py-4 dark:border-gray-800 dark:bg-gray-800/60">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
      <span className="font-semibold text-gray-900 dark:text-white">{q}</span>
      <ChevronDown
        className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180"
        aria-hidden="true"
      />
    </summary>
    <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{a}</p>
  </details>
);

const LocationPageView: React.FC<{ data: LocationPageData }> = ({ data }) => {
  const canonical = `${siteUrl()}/${data.slug}`;
  const services = data.serviceSlugs
    .map((slug) => serviceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <Helmet>
        <title>{data.title}</title>
        <meta name="description" content={data.metaDescription} />
        <meta
          name="keywords"
          content={[
            data.keyword,
            ...services.map((s) => s.name),
            `SoSapient ${data.city}`,
          ].join(', ')}
        />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.title} />
        <meta name="twitter:description" content={data.metaDescription} />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />

        {/* One Service node per listed service — matches the pattern used by
            ServiceDetail.tsx so entity signals stay consistent. */}
        {services.map((s) => (
          <script key={s.slug} type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: `${s.name} in ${data.city}`,
              description: s.seoDescription,
              url: `${siteUrl()}/services/${s.slug}`,
              provider: {
                '@type': 'Organization',
                name: 'SoSapient',
                url: siteUrl(),
              },
              serviceType: s.name,
              areaServed: data.city,
            })}
          </script>
        ))}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl()}/` },
              { '@type': 'ListItem', position: 2, name: `${data.keyword}`.replace(/^\w/, (c) => c.toUpperCase()), item: canonical },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: data.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="border-b border-gray-100 bg-gray-50 py-14 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            <Link to="/" className="hover:text-primary-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">{data.title.split('|')[0].trim()}</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
            {data.hasOffice ? (
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {data.presenceLabel}
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            {data.h1}
          </h1>
          <div className="mt-4 max-w-3xl space-y-4">
            {data.intro.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white hover:bg-primary-700"
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-gray-300 px-6 py-2.5 font-semibold text-gray-700 hover:border-primary-600 hover:text-primary-600 dark:border-gray-700 dark:text-gray-200"
            >
              View services
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Services we provide in {data.city}
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-primary-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-primary-700"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 dark:text-white">
                    {s.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {s.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 dark:text-primary-400">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-y border-gray-100 bg-gray-50 py-14 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            What we build for {data.city} businesses
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {data.useCases.map((u) => (
              <div
                key={u.title}
                className="rounded-xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-gray-800/60"
              >
                <h3 className="flex items-start gap-2 font-semibold text-gray-900 dark:text-white">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-600 dark:text-primary-400"
                    aria-hidden="true"
                  />
                  {u.title}
                </h3>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {u.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-3">
            {data.faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Related internal links */}
      <section className="border-t border-gray-100 py-10 dark:border-gray-800">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Related pages
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {data.relatedLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:border-primary-600 hover:text-primary-600 dark:border-gray-700 dark:text-gray-200"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-12 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold">
              Looking for a reliable technology partner in {data.city}?
            </h2>
            <p className="mt-2 text-primary-100">
              Tell us what you are trying to build — you will get a written scope and estimate,
              not a sales pitch.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-2.5 font-semibold text-primary-700 hover:bg-primary-50"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};

const LocationPage: React.FC = () => {
  // The9 slugs are declared as explicit static <Route>s in App.tsx (a
  // catch-all :slug would shadow NotFound), so read the slug from the URL
  // instead of a route param.
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  const data = locationBySlug(slug);

  if (!data) {
    return (
      <>
        <Helmet>
          <title>Page not found | SoSapient</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Page not found</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white hover:bg-primary-700"
          >
            Go home
          </Link>
        </div>
      </>
    );
  }

  return <LocationPageView data={data} />;
};

export default LocationPage;
