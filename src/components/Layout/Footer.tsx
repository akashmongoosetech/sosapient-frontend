import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { trackFormSubmit } from '../../utils/analytics';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Send,
  AlertCircle,
  type LucideIcon,
} from 'lucide-react';
import { fadeUp } from '../Home/shared';
import { COUNTRY_PAGES } from '../../data/countries';

/* ------------------------------------------------------------------ */
/* Design tokens: one place to keep sizes consistent across the footer */
/* ------------------------------------------------------------------ */
const T = {
  // Column headings: all identical
  heading: 'text-sm font-semibold text-white',
  // Every link / body line: all identical
  link: 'text-sm text-gray-400 transition-colors duration-200 hover:text-white',
  // Chips / legal / meta: all identical
  small: 'text-xs',
  // Every icon container: all identical
  iconBox:
    'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-violet-300 ring-1 ring-white/10',
  divider: 'border-t border-white/10',
  focus:
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-secondary-900',
} as const;

type FooterLink = { name: string; path: string; cta?: boolean };

const footerLinks: Record<string, FooterLink[]> = {
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/about#team' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ],
  Services: [
    { name: 'Frontend Development', path: '/services/frontend-development' },
    { name: 'AI Development', path: '/services/ai-development' },
    { name: 'AI Automations', path: '/services/ai-automations' },
    { name: 'RAG System Integration', path: '/services/rag-system-integration' },
    // { name: 'Custom CRM Development', path: '/services/custom-crm-development' },
    { name: 'SaaS Product Development', path: '/services/saas-product-development' },
    { name: 'Digital Marketing', path: '/services/digital-marketing' },
    { name: 'Social Media Promotion', path: '/services/social-media-promotion' },
    { name: 'E-commerce Development', path: '/services/ecommerce-development' },
    // { name: 'HRMS Software', path: '/services/hrms-software-development' },
    { name: 'Performance Marketing', path: '/services/performance-marketing' },
    { name: 'View all services', path: '/services', cta: true },
  ],
  Products: [
    { name: 'HRMS Software', path: '/products/hrms-software' },
    { name: 'Custom CRM', path: '/products/custom-crm' },
    { name: 'Enterprise ERP Solution', path: '/products/enterprise-erp' },
    { name: 'Real Estate CRM Solution', path: '/products/real-estate-crm' },
    { name: 'Healthcare Management Solution', path: '/products/healthcare-management' },
    { name: 'Learning Management System', path: '/products/learning-management-system' },
    { name: 'Inventory Management Software', path: '/products/inventory-management' },
    { name: 'Project Management Software', path: '/products/project-management' },
    { name: 'View all products', path: '/products', cta: true },
  ],
  Industries: [
    { name: 'Healthcare & Telehealth', path: '/industries/healthcare-telehealth' },
    { name: 'E-commerce & Retail', path: '/industries/ecommerce-retail' },
    { name: 'AI & Automation', path: '/industries/artificial-intelligence-automation' },
    { name: 'Cloud & DevOps', path: '/industries/cloud-devops' },
    { name: 'Cybersecurity', path: '/industries/cybersecurity' },
    { name: 'Education & EdTech', path: '/industries/education-edtech' },
    { name: 'Manufacturing & Logistics', path: '/industries/manufacturing-logistics' },
    { name: 'View all industries', path: '/industries', cta: true },
  ],
  Resources: [
    { name: 'Blog', path: '/blog' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Support', path: '/contact' },
  ],
};

const socialLinks: { icon: LucideIcon; href: string; label: string }[] = [
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61553017931533', label: 'Facebook' },
  { icon: Twitter, href: 'https://x.com/SoSapient_tech', label: 'Twitter' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/100043699/', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/sosapient/', label: 'Instagram' },
];

type ContactItem = { label: string; value: string; href?: string };
type ContactGroup = { title: string; icon: LucideIcon; items: ContactItem[] };

const contactGroups: ContactGroup[] = [
  {
    title: 'Email us',
    icon: Mail,
    items: [
      { label: 'General', value: 'admin@sosapient.in', href: 'mailto:admin@sosapient.in' },
      { label: 'Sales', value: 'sales@sosapient.in', href: 'mailto:sales@sosapient.in' },
      { label: 'HR', value: 'hrd@sosapient.in', href: 'mailto:hrd@sosapient.in' },
    ],
  },
  {
    title: 'Call us',
    icon: Phone,
    items: [
      { label: 'Sales & general', value: '+91-9685533878', href: 'tel:+919685533878' },
      { label: 'HR', value: '+91-8815596247', href: 'tel:+918815596247' },
    ],
  },
  {
    title: 'Visit us',
    icon: MapPin,
    items: [{ label: 'Head office', value: 'Anand Nagar, Vasant Vihar, Ujjain (M.P.) 456010, India' }],
  },
];

// Cities we mention in the footer. Every city here has a real page under
// /software-company-in-<slug> (bespoke for Ujjain & Indore, template for the rest —
// see src/data/cityPages.ts). Add a new city there first, then here.
const cities: { name: string; path?: string }[] = [
  { name: 'Ujjain (HQ)', path: '/software-company-in-ujjain' },
  { name: 'Indore', path: '/software-company-in-indore' },
  { name: 'Bhopal', path: '/software-company-in-bhopal' },
  { name: 'Mumbai', path: '/software-company-in-mumbai' },
  { name: 'Pune', path: '/software-company-in-pune' },
  { name: 'Bengaluru', path: '/software-company-in-bengaluru' },
  { name: 'Delhi NCR', path: '/software-company-in-delhi-ncr' },
  { name: 'Hyderabad', path: '/software-company-in-hyderabad' },
  { name: 'Ahmedabad', path: '/software-company-in-ahmedabad' },
  { name: 'Dubai', path: '/software-company-in-dubai' },
  { name: 'Kolkata', path: '/software-company-in-kolkata' },
  { name: 'Chennai', path: '/software-company-in-chennai' },
  { name: 'Surat', path: '/software-company-in-surat' },
  { name: 'Jaipur', path: '/software-company-in-jaipur' },
  { name: 'Lucknow', path: '/software-company-in-lucknow' },
  { name: 'Coimbatore', path: '/software-company-in-coimbatore' },
  { name: 'Nagpur', path: '/software-company-in-nagpur' },
  { name: 'Visakhapatnam', path: '/software-company-in-visakhapatnam' },
  { name: 'Vadodara', path: '/software-company-in-vadodara' },
  { name: 'Kochi', path: '/software-company-in-kochi' },
  { name: 'Chandigarh', path: '/software-company-in-chandigarh' },
  { name: 'Ludhiana', path: '/software-company-in-ludhiana' },
  { name: 'Nashik', path: '/software-company-in-nashik' },
  { name: 'Rajkot', path: '/software-company-in-rajkot' },
  { name: 'Bhubaneswar', path: '/software-company-in-bhubaneswar' },
  { name: 'Thiruvananthapuram', path: '/software-company-in-thiruvananthapuram' },
  { name: 'Patna', path: '/software-company-in-patna' },
  { name: 'Raipur', path: '/software-company-in-raipur' },
  { name: 'Kanpur', path: '/software-company-in-kanpur' },
  { name: 'Ranchi', path: '/software-company-in-ranchi' },
];

const markets = COUNTRY_PAGES;

const directories = [
  { name: 'Clutch', href: 'https://clutch.co/profile/sosapient' },
  { name: 'Sortlist', href: 'https://app.sortlist.com/sosapient' },
  { name: 'TechBehemoths', href: 'https://techbehemoths.com/company/sosapient' },
  { name: 'Agency Spotter', href: 'https://www.agencyspotter.com/sosapient' },
  { name: 'Designrush', href: 'https://www.designrush.com/agency/profile/sosapient#reviews' },
];

const legalLinks = [
  { name: 'Privacy Policy', path: '/privacy' },
  { name: 'Terms', path: '/terms' },
  { name: 'Cookies', path: '/cookies' },
];

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li
    className={`${T.small} inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-gray-300`}
  >
    {children}
  </li>
);

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus({ type: null, message: '' });
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Subscription failed');
      }

      setEmail('');
      trackFormSubmit('newsletter');
      navigate('/thank-you');
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to subscribe',
      });
    } finally {
      setBusy(false);
    }
  };

  const resetCookieConsent = () => {
    try {
      localStorage.removeItem('sosapient_consent');
    } catch {
      /* ignore */
    }
    window.location.reload();
  };

  return (
    <footer className="relative overflow-hidden bg-secondary-900 text-gray-300">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: 'radial-gradient(rgba(183,163,215,0.8) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-primary-600/20 blur-3xl motion-reduce:animate-none animate-float-slow" />
        <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-secondary-600/20 blur-3xl motion-reduce:animate-none animate-float-slower" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-400/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============ 1. Newsletter ============ */}
        <motion.section
          {...fadeUp}
          aria-labelledby="footer-newsletter-title"
          className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8 lg:p-10"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(120deg, rgba(109,77,148,0.35) 0%, rgba(57,38,155,0.35) 100%)',
            }}
          />
          <div className="relative grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className={T.iconBox}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 id="footer-newsletter-title" className="text-xl font-semibold text-white sm:text-2xl">
                  Stay updated on tech that matters
                </h3>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-300">
                Practical notes on our services, AI and industry work. About once a month, never spam.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                {/* Honeypot */}
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-12 min-w-0 flex-1 rounded-xl border border-white/15 bg-gray-950/60 px-4 text-sm text-white placeholder:text-gray-500 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                <button
                  type="submit"
                  disabled={busy}
                  className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 px-6 text-sm font-semibold text-white shadow-lg shadow-primary-600/20 transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${T.focus}`}
                >
                  {busy ? 'Subscribing…' : 'Subscribe'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              {status.type === 'error' && (
                <p role="alert" className="mt-3 inline-flex items-center gap-1.5 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {status.message}
                </p>
              )}
            </div>
          </div>
        </motion.section>

        {/* ============ 2. Brand + link columns ============ */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link
              to="/"
              className={`inline-flex rounded-md ${T.focus}`}
              aria-label="SoSapient home"
            >
              <img
                src="https://ik.imagekit.io/sentyaztie/Dlogo.png?updatedAt=1749928182723"
                className="h-auto w-40 brightness-0 invert"
                alt="SoSapient logo"
                width={160}
                height={40}
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-400">
              A team of developers and designers building digital products that help businesses grow.
            </p>
            <ul className="mt-6 flex gap-2.5">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SoSapient on ${social.label}`}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 ring-1 ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 hover:text-white hover:shadow-lg hover:shadow-primary-600/30 ${T.focus}`}
                  >
                    <social.icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => {
            const span =
              title === 'Services' || title === 'Products'
                ? 'col-span-2 md:col-span-2 lg:col-span-2'
                : 'col-span-1 md:col-span-2 lg:col-span-2';
            const id = `footer-${title.toLowerCase()}`;
            return (
              <nav key={title} aria-labelledby={id} className={span}>
                <h4 id={id} className={T.heading}>
                  {title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className={`${T.link} ${T.focus} inline-flex items-center gap-1 rounded-sm ${
                          link.cta ? 'pt-1 font-medium text-violet-300 hover:text-white' : ''
                        }`}
                      >
                        {link.name}
                        {link.cta && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        {/* ============ 3. Contact ============ */}
        <section aria-label="Contact details" className={`${T.divider} py-10`}>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {contactGroups.map((group) => (
              <div key={group.title} className="flex items-start gap-4">
                <span className={T.iconBox}>
                  <group.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h4 className={T.heading}>{group.title}</h4>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={item.value} className="text-sm leading-snug">
                        <span className="block text-xs text-gray-500">{item.label}</span>
                        {item.href ? (
                          <a href={item.href} className={`${T.link} ${T.focus} break-words rounded-sm`}>
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-gray-400">{item.value}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ 4. Presence ============ */}
        <section aria-label="Where we work" className={`${T.divider} py-10`}>
          <dl className="space-y-6">
            {/* Cities */}
            <div className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:items-start sm:gap-6">
              <dt className={`${T.heading} sm:pt-1.5`}>Cities:</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {cities.map((city) => (
                    <li
                      key={city.name}
                      className={`${T.small} inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-gray-300`}
                    >
                      {city.path ? (
                        <Link
                          to={city.path}
                          className={`rounded-sm transition-colors hover:text-white ${T.focus}`}
                        >
                          {city.name}
                        </Link>
                      ) : (
                        city.name
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            {/* Markets */}
            <div className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:items-start sm:gap-6">
              <dt className={`${T.heading} sm:pt-1.5`}>Markets we serve:</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {markets.map((market) => (
                    <Chip key={market.name}>
                      {market.path ? (
                        <Link
                          to={market.path}
                          className="transition-colors hover:text-white"
                          aria-label={`${market.name} landing page`}
                        >
                          {market.name}
                        </Link>
                      ) : (
                        market.name
                      )}
                    </Chip>
                  ))}
                </ul>
              </dd>
            </div>

            {/* Find us on: different style (link buttons, not chips) */}
            <div className="grid gap-3 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
              <dt className={T.heading}>Find us on:</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {directories.map((d) => (
                    <li key={d.name}>
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-1.5 rounded-sm border-b border-primary-400/40 pb-0.5 text-sm font-medium text-violet-200 transition-colors hover:border-white hover:text-white ${T.focus}`}
                      >
                        {d.name}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        {/* ============ 5. Bottom bar ============ */}
        <div
          className={`${T.divider} flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between`}
        >
          <div className="flex flex-col items-start gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {/*
                TechBehemoths verification badge.
                Keep ALL of the following true — verification breaks otherwise:
                  - the link stays a normal followed link (never rel="nofollow")
                  - it renders in the served HTML (this site is prerendered by
                    scripts/prerender.mjs, so the footer ships as static HTML on
                    every page — do NOT move this behind a client-only render)
                  - cdn.techbehemoths.com stays in the img-src CSP allowlist
                    (public/_headers), or the image is blocked
                The white chip is required: the badge SVG uses dark navy text
                (#242F46) which is unreadable on this dark footer.
              */}
              <a
                href="https://techbehemoths.com/company/sosapient"
                target="_blank"
                rel="noopener"
                data-techbehemoths-verification
                aria-label="Verified company on TechBehemoths"
                className="inline-flex rounded-lg bg-white px-3 py-2 shadow-sm ring-1 ring-white/20 transition hover:shadow-md"
              >
                <img
                  src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
                  alt="TechBehemoths Verification"
                  className="h-10 w-auto"
                  loading="eager"
                  decoding="async"
                  width={123}
                  height={40}
                />
              </a>

              {/* DesignRush agency reviews badge */}
              <script
                type="text/javascript"
                src="https://www.designrush.com/topbest/js/widgets/agency-reviews.js"
              />
              <a
                href="https://www.designrush.com/agency/profile/sosapient#reviews"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read SoSapient reviews on DesignRush"
                className="inline-flex items-center justify-center transition-transform hover:scale-105"
              >
                <img
                  src="/logo/designrush.png"
                  alt="Read SoSapient reviews on DesignRush"
                  width="180"
                  height="90"
                  loading="lazy"
                  className="w-[120px] sm:w-[140px] h-auto object-contain"
                />
              </a>
            </div>

            <p className={`${T.small} text-gray-500`}>
              © {new Date().getFullYear()} SoSapient. All rights reserved. Crafted in Ujjain, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalLinks.map((l) => (
              <Link
                key={l.name}
                to={l.path}
                className={`${T.small} ${T.focus} rounded-sm text-gray-400 transition-colors hover:text-white`}
              >
                {l.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={resetCookieConsent}
              className={`${T.small} ${T.focus} rounded-sm text-gray-400 transition-colors hover:text-white`}
            >
              Cookie settings
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`group inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-300 ring-1 ring-white/10 transition hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 hover:text-white ${T.focus}`}
              aria-label="Back to top"
            >
              <ArrowUp
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;