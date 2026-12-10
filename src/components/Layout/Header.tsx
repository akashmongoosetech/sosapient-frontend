import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Menu, X, Moon, Sun, ChevronDown, ArrowRight, ArrowUpRight, Info, Newspaper, Briefcase, Mail,
  Facebook, Linkedin, Instagram, Twitter, Sparkles, Bot, Building2, Cloud, Store, Smartphone,
  Megaphone, UserPlus, PackageOpen, type LucideIcon,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { SERVICES, SERVICE_CATEGORIES, servicesByCategory } from '../../data/services';
import { INDUSTRIES } from '../../data/industries';
import { PRODUCTS } from '../../data/products';
import { DOMAIN_PAGES, type DomainIconKey } from '../../data/domainPages';
import { serviceIcon } from '../services/ServiceCard';
import { resolveImageUrl } from '../../utils/imageUrl';

const LOGO_URL = 'https://ik.imagekit.io/sentyaztie/Dlogo.png?updatedAt=1749928182723';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61553017931533', Icon: Facebook },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/100043699/', Icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/sosapient/', Icon: Instagram },
  { label: 'Twitter', href: 'https://x.com/SoSapient_tech', Icon: Twitter },
];

/** Engineering domain icon keys → lucide components (data stays icon-free). */
const DOMAIN_ICONS: Record<DomainIconKey, LucideIcon> = {
  ai: Bot,
  erp: Building2,
  cloud: Cloud,
  commerce: Store,
  mobile: Smartphone,
  marketing: Megaphone,
  hire: UserPlus,
};

type MenuId = 'about' | 'services' | 'products' | 'industries' | 'blog' | 'casestudies';

const aboutMenuItems = [
  { name: 'About Us', path: '/about', description: 'Our story, mission and team', Icon: Info, gradient: 'from-blue-500 to-cyan-500' },
  { name: 'Blog', path: '/blog', description: 'Insights, guides and updates', Icon: Newspaper, gradient: 'from-purple-500 to-pink-500' },
  { name: 'Careers', path: '/careers', description: 'Join our growing team', Icon: Briefcase, gradient: 'from-green-500 to-teal-500' },
  { name: 'Contact', path: '/contact', description: 'Get in touch with us', Icon: Mail, gradient: 'from-orange-500 to-red-500' },
  { name: 'Products', path: '/products', description: 'Explore our products', Icon: PackageOpen, gradient: 'from-violet-500 to-blue-500' },
];

const navItems: { name: string; path: string; menu?: MenuId }[] = [
  // { name: 'Home', path: '/' },
  { name: 'About', path: '/about', menu: 'about' },
  { name: 'Services', path: '/services', menu: 'services' },
  { name: 'Products', path: '/products', menu: 'products' },
  { name: 'Industries', path: '/industries', menu: 'industries' },
  { name: 'Case Studies', path: '/case-studies', menu: 'casestudies' },
  { name: 'Blog', path: '/blog', menu: 'blog' },
  { name: 'Training', path: '/training' },
];

/* ------------------------------------------------------------------ */
/* Shared style tokens                                                 */
/* ------------------------------------------------------------------ */

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500';

const panelCls =
  'flex max-h-[calc(100vh-7.5rem)] flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xl shadow-secondary-900/10 dark:border-white/10 dark:bg-gray-900 dark:shadow-black/50';

const accentBar =
  'h-0.5 shrink-0 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500';

const sectionLabelCls =
  'flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400';

const footerBarCls =
  'flex shrink-0 flex-col gap-3 border-t border-gray-100 bg-gray-50/80 px-5 py-3.5 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between';

const triggerCls = (active: boolean) =>
  `flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-[15px] font-semibold tracking-tight transition-colors duration-200 xl:px-4 ${focusRing} ${
    active
      ? 'bg-primary-100/80 text-primary-700 dark:bg-white/10 dark:text-primary-300'
      : 'text-gray-800 hover:bg-gray-100 hover:text-primary-700 dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-primary-300'
  }`;

/** Gradient icon tile shared by every dropdown row. */
const IconTile: React.FC<{ Icon: LucideIcon; gradient: string; size?: 'sm' | 'md' }> = ({
  Icon,
  gradient,
  size = 'sm',
}) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center bg-gradient-to-br ${gradient} text-white shadow-sm transition-transform duration-150 group-hover:scale-105 ${
      size === 'md' ? 'h-10 w-10 rounded-xl' : 'h-8 w-8 rounded-lg'
    }`}
  >
    <Icon className={size === 'md' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} aria-hidden="true" />
  </span>
);

/* ------------------------------------------------------------------ */
/* Latest-post previews (Blog & Case Studies dropdowns)                */
/* ------------------------------------------------------------------ */

type PreviewItem = {
  key: string;
  to: string;
  title: string;
  meta: string;
  image: string;
  /** API-provided gradient for the fallback tile (case studies only). */
  gradient?: string;
};

type PreviewData = { items: PreviewItem[]; total: number };
type PreviewStatus = 'idle' | 'loading' | 'done';

const toTimestamp = (v?: string): number => {
  const t = new Date(v || 0).getTime();
  return Number.isNaN(t) ? 0 : t;
};

const formatPreviewDate = (v?: string): string => {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const PreviewThumb: React.FC<{
  item: PreviewItem;
  Icon: LucideIcon;
  fallbackGradient: string;
}> = ({ item, Icon, fallbackGradient }) => {
  const [ok, setOk] = useState(Boolean(item.image));
  useEffect(() => setOk(Boolean(item.image)), [item.image]);
  if (ok && item.image) {
    return (
      <img
        src={item.image}
        alt=""
        loading="lazy"
        onError={() => setOk(false)}
        className="h-14 w-20 shrink-0 rounded-lg object-cover shadow-sm ring-1 ring-black/5 dark:ring-white/10"
      />
    );
  }
  return (
    <span
      className={`inline-flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient || fallbackGradient} text-white shadow-sm`}
      aria-hidden="true"
    >
      <Icon className="h-5 w-5" />
    </span>
  );
};

/** Rows + loading skeletons + empty state, shared by both preview dropdowns. */
const PreviewList: React.FC<{
  status: PreviewStatus;
  data: PreviewData | null;
  Icon: LucideIcon;
  fallbackGradient: string;
  emptyText: string;
  close: () => void;
}> = ({ status, data, Icon, fallbackGradient, emptyText, close }) => {
  if (status === 'done' && (!data || data.items.length === 0)) {
    return (
      <p className="px-5 py-7 text-center text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        {emptyText}
      </p>
    );
  }
  if (!data) {
    return (
      <div className="space-y-1 px-2.5 pb-2 pt-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl p-2">
            <div className="h-14 w-20 shrink-0 animate-pulse rounded-lg bg-gray-100 dark:bg-white/10" />
            <div className="min-w-0 flex-1 space-y-2 py-1">
              <div className="h-3.5 w-3/4 animate-pulse rounded bg-gray-100 dark:bg-white/10" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100/70 dark:bg-white/5" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <ul className="space-y-0.5 px-2.5 pb-2 pt-1.5">
      {data.items.map((it) => (
        <li key={it.key}>
          <Link
            to={it.to}
            onClick={close}
            title={it.title}
            className={`group flex items-center gap-3 rounded-xl p-2 transition-colors duration-150 hover:bg-primary-50 dark:hover:bg-white/10 ${focusRing}`}
          >
            <PreviewThumb item={it} Icon={Icon} fallbackGradient={fallbackGradient} />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold leading-snug text-gray-900 line-clamp-2 group-hover:text-primary-700 dark:text-gray-100 dark:group-hover:text-primary-300">
                {it.title}
              </span>
              <span className="mt-0.5 block truncate text-xs text-gray-500 dark:text-gray-400">
                {it.meta}
              </span>
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 text-primary-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
};

/* ------------------------------------------------------------------ */
/* Desktop dropdown shell: trigger + hover bridge + animated panel      */
/* ------------------------------------------------------------------ */

interface NavDropdownProps {
  id: string;
  label: string;
  to: string;
  active: boolean;
  open: boolean;
  onOpen: () => void;
  onScheduleClose: () => void;
  onClose: () => void;
  /** 'trigger' = small menu centred under its button, 'bar' = mega menu aligned to the header bar */
  anchor: 'trigger' | 'bar';
  maxWidthClass?: string;
  /** Panel width for 'trigger'-anchored menus (bar menus use maxWidthClass). */
  triggerWidthClass?: string;
  reduceMotion: boolean;
  children: React.ReactNode;
}

const NavDropdown: React.FC<NavDropdownProps> = ({
  id, label, to, active, open, onOpen, onScheduleClose, onClose, anchor,
  maxWidthClass = 'max-w-none', triggerWidthClass = 'w-[340px]', reduceMotion, children,
}) => {
  const offset = reduceMotion ? 0 : 10;
  return (
    <div
      className={anchor === 'trigger' ? 'relative' : 'static'}
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onScheduleClose();
      }}
    >
      <Link
        to={to}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={`${id}-panel`}
        onFocus={onOpen}
        onClick={onClose}
        className={triggerCls(active)}
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </Link>
      <AnimatePresence>
        {open && (
          <div
            className={
              anchor === 'trigger'
                ? `absolute left-1/2 top-full z-50 ${triggerWidthClass} -translate-x-1/2 pt-3`
                : 'absolute inset-x-0 top-full z-50 pt-3'
            }
          >
            <motion.div
              id={`${id}-panel`}
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: offset * 0.6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`mx-auto w-full ${maxWidthClass}`}
            >
              <div className={panelCls}>
                <div className={accentBar} aria-hidden="true" />
                {children}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState<MenuId | null>(null);
  const closeTimer = useRef<number | null>(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const reduceMotion = !!useReducedMotion();

  /* Latest blog / case-study previews — fetched lazily on first open only. */
  const [blogPreview, setBlogPreview] = useState<PreviewData | null>(null);
  const [blogStatus, setBlogStatus] = useState<PreviewStatus>('idle');
  const [casePreview, setCasePreview] = useState<PreviewData | null>(null);
  const [caseStatus, setCaseStatus] = useState<PreviewStatus>('idle');
  const blogAttempted = useRef(false);
  const caseAttempted = useRef(false);

  const loadBlogPreview = useCallback(async () => {
    if (blogAttempted.current) return;
    blogAttempted.current = true;
    setBlogStatus('loading');
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/blogs?page=1&limit=6&status=published`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const latest = [...json.data].sort(
          (a: any, b: any) =>
            toTimestamp(b.publishedAt || b.createdAt) - toTimestamp(a.publishedAt || a.createdAt)
        );
        setBlogPreview({
          items: latest.slice(0, 3).map((p: any, i: number) => ({
            key: String(p._id || p.slug || `post-${i}`),
            to: `/blog/${p.slug}`,
            title: String(p.title || 'Blog post'),
            meta: [p.category, formatPreviewDate(p.publishedAt || p.createdAt)]
              .filter(Boolean)
              .join(' · '),
            image: resolveImageUrl(p.image),
          })),
          total: Number(json.pagination?.totalItems ?? json.pagination?.totalBlogs) || 0,
        });
      }
    } catch {
      // Preview is optional — the "See all" link still works.
    } finally {
      setBlogStatus('done');
    }
  }, []);

  const loadCasePreview = useCallback(async () => {
    if (caseAttempted.current) return;
    caseAttempted.current = true;
    setCaseStatus('loading');
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/case-studies/public?page=1&limit=6`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const latest = [...json.data].sort(
          (a: any, b: any) => toTimestamp(b.createdAt) - toTimestamp(a.createdAt)
        );
        setCasePreview({
          items: latest.slice(0, 3).map((p: any, i: number) => ({
            key: String(p._id || p.slug || `case-${i}`),
            to: `/case-studies/${p.slug}`,
            title: String(p.title || 'Case study'),
            meta: [p.client, p.duration].filter(Boolean).join(' · '),
            image: resolveImageUrl(p.thumbnailImageUrl),
            gradient: typeof p.color === 'string' ? p.color : undefined,
          })),
          total: Number(json.pagination?.totalItems) || 0,
        });
      }
    } catch {
      // Preview is optional — the "See all" link still works.
    } finally {
      setCaseStatus('done');
    }
  }, []);

  const prefetchPreview = useCallback(
    (id: MenuId) => {
      if (id === 'blog') void loadBlogPreview();
      else if (id === 'casestudies') void loadCasePreview();
    },
    [loadBlogPreview, loadCasePreview]
  );

  const clearTimer = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const open = useCallback((id: MenuId) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(id);
  }, []);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 150);
  }, []);

  const closeAllDropdowns = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(null);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => clearTimer, []);

  useEffect(() => {
    if (!openMenu && !isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openMenu, isMenuOpen]);

  // Lock body scroll while the mobile overlay is open
  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  // Close everything when the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Close the menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(null);
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const dropdownProps = (id: MenuId, label: string, to: string) => ({
    id: `nav-${id}`,
    label,
    to,
    active: isActive(to),
    open: openMenu === id,
    onOpen: () => {
      open(id);
      prefetchPreview(id);
    },
    onScheduleClose: scheduleClose,
    onClose: closeAllDropdowns,
    reduceMotion,
  });

  const rowCls = `group flex items-center gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-primary-50 dark:hover:bg-white/10 ${focusRing}`;

  /* ---------------------------- Desktop panels ---------------------------- */

  const renderAbout = (item: { name: string; path: string }) => (
    <NavDropdown key={item.name} {...dropdownProps('about', item.name, item.path)} anchor="trigger">
      <ul className="p-2">
        {aboutMenuItems.map((sub) => (
          <li key={sub.path + sub.name}>
            <Link to={sub.path} onClick={closeAllDropdowns} className={rowCls}>
              <IconTile Icon={sub.Icon} gradient={sub.gradient} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-gray-900 group-hover:text-primary-700 dark:text-gray-100 dark:group-hover:text-primary-300">
                  {sub.name}
                </span>
                <span className="block text-xs leading-snug text-gray-500 dark:text-gray-400">
                  {sub.description}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-primary-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-gray-100 bg-gray-50/80 px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
        <Link
          to="/about"
          onClick={closeAllDropdowns}
          className={`inline-flex items-center gap-1.5 rounded text-xs font-bold text-primary-600 transition-all hover:gap-2.5 dark:text-primary-400 ${focusRing}`}
        >
          More about us <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </NavDropdown>
  );

  const renderServices = (item: { name: string; path: string }) => (
    <NavDropdown key={item.name} {...dropdownProps('services', item.name, item.path)} anchor="bar">
      <div className="grid min-h-0 flex-1 gap-4 p-4 lg:grid-cols-[280px_1fr] lg:grid-rows-[minmax(0,1fr)] xl:grid-cols-[310px_1fr]">
        {/* Engineering Domains — routes from src/data/domainPages.ts */}
        <section
          aria-labelledby="nav-domains-heading"
          className="flex min-h-0 flex-col rounded-2xl border border-primary-100 bg-primary-50/60 p-3 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <div className="flex shrink-0 items-center justify-between px-2 pb-2 pt-1">
            <h3 id="nav-domains-heading" className="font-display text-sm font-bold text-gray-900 dark:text-white">
              Engineering Domains
            </h3>
            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-primary-700 ring-1 ring-primary-100 dark:bg-white/10 dark:text-primary-300 dark:ring-white/10">
              {DOMAIN_PAGES.length}
            </span>
          </div>
          <ul className="min-h-0 flex-1 space-y-0.5 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
            {DOMAIN_PAGES.map((d) => {
              const Icon = DOMAIN_ICONS[d.icon];
              return (
                <li key={d.slug}>
                  <Link
                    to={`/engineering-domains/${d.slug}`}
                    onClick={closeAllDropdowns}
                    title={d.headline}
                    className={`group flex items-center gap-3 rounded-xl p-2 transition-all duration-150 hover:bg-white hover:shadow-sm dark:hover:bg-white/10 ${focusRing}`}
                  >
                    <IconTile Icon={Icon} gradient={d.gradient} size="md" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-snug text-gray-900 group-hover:text-primary-700 dark:text-gray-100 dark:group-hover:text-primary-300">
                        {d.name}
                      </span>
                      <span className="block text-xs leading-snug text-gray-500 line-clamp-1 dark:text-gray-400">
                        {d.headline}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-primary-500 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Category columns */}
        <div className="min-h-0 min-w-0 overflow-y-auto overscroll-contain px-1 py-1 [scrollbar-width:thin]">
          <div className="grid grid-cols-1 gap-x-5 gap-y-4 lg:grid-cols-2 xl:grid-cols-3">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="min-w-0">
                <p className={`${sectionLabelCls} border-b border-gray-100 pb-1.5 dark:border-white/10`}>
                  {cat.label}
                </p>
                <ul className="mt-1.5">
                  {servicesByCategory(cat.id).map((s) => {
                    const Icon = serviceIcon(s.icon);
                    return (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={closeAllDropdowns}
                          title={s.shortDescription}
                          className={`group flex items-center gap-2.5 rounded-lg px-2 py-1 transition-colors duration-150 hover:bg-primary-50 dark:hover:bg-white/10 ${focusRing}`}
                        >
                          <IconTile Icon={Icon} gradient={s.gradient} />
                          <span className="min-w-0 text-sm font-semibold leading-snug text-gray-800 line-clamp-2 group-hover:text-primary-700 dark:text-gray-200 dark:group-hover:text-primary-300">
                            {s.shortName}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spotlight bar */}
      <div className={footerBarCls}>
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-white/10 dark:text-primary-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-gray-900 dark:text-white">
              What can we build for you?
            </p>
            <p className="text-xs leading-snug text-gray-500 dark:text-gray-400">
              {SERVICES.length} specialized offerings across {SERVICE_CATEGORIES.length} categories — from AI to cloud to growth.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/contact"
            onClick={closeAllDropdowns}
            className={`inline-flex min-h-[40px] items-center justify-center rounded-xl border border-gray-200 bg-white px-4 text-sm font-bold text-gray-800 transition hover:border-primary-300 hover:text-primary-700 dark:border-white/15 dark:bg-transparent dark:text-gray-100 dark:hover:border-primary-500 ${focusRing}`}
          >
            Start a Project
          </Link>
          <Link
            to="/services"
            onClick={closeAllDropdowns}
            className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${focusRing}`}
          >
            View All Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </NavDropdown>
  );

  const renderBlog = (item: { name: string; path: string }) => (
    <NavDropdown
      key={item.name}
      {...dropdownProps('blog', item.name, item.path)}
      anchor="trigger"
      triggerWidthClass="w-[380px] max-w-[calc(100vw_-_1.5rem)]"
    >
      <div className="flex items-center justify-between px-4 pb-1 pt-3.5">
        <p className={sectionLabelCls}>
          <span className="h-px w-4 bg-gradient-to-r from-primary-500 to-secondary-500" aria-hidden="true" />
          Recent Blog Posts
        </p>
        {blogPreview && blogPreview.total > 0 && (
          <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-bold text-primary-700 ring-1 ring-primary-100 dark:bg-white/10 dark:text-primary-300 dark:ring-white/10">
            {blogPreview.total}
          </span>
        )}
      </div>
      <PreviewList
        status={blogStatus}
        data={blogPreview}
        Icon={Newspaper}
        fallbackGradient="from-primary-600 to-secondary-600"
        emptyText="Fresh posts are on the way — check back soon."
        close={closeAllDropdowns}
      />
      <div className="border-t border-gray-100 bg-gray-50/80 px-3.5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
        <Link
          to="/blog"
          onClick={closeAllDropdowns}
          className={`group flex w-full items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${focusRing}`}
        >
          See all blog posts
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </NavDropdown>
  );

  const renderCaseStudies = (item: { name: string; path: string }) => (
    <NavDropdown
      key={item.name}
      {...dropdownProps('casestudies', item.name, item.path)}
      anchor="trigger"
      triggerWidthClass="w-[380px] max-w-[calc(100vw_-_1.5rem)]"
    >
      <div className="flex items-center justify-between px-4 pb-1 pt-3.5">
        <p className={sectionLabelCls}>
          <span className="h-px w-4 bg-gradient-to-r from-primary-500 to-secondary-500" aria-hidden="true" />
          Recent Case Studies
        </p>
        {casePreview && casePreview.total > 0 && (
          <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-bold text-primary-700 ring-1 ring-primary-100 dark:bg-white/10 dark:text-primary-300 dark:ring-white/10">
            {casePreview.total}
          </span>
        )}
      </div>
      <PreviewList
        status={caseStatus}
        data={casePreview}
        Icon={Briefcase}
        fallbackGradient="from-secondary-600 to-primary-600"
        emptyText="New case studies are coming soon."
        close={closeAllDropdowns}
      />
      <div className="border-t border-gray-100 bg-gray-50/80 px-3.5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
        <Link
          to="/case-studies"
          onClick={closeAllDropdowns}
          className={`group flex w-full items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${focusRing}`}
        >
          See all case studies
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </NavDropdown>
  );

  const renderIndustries = (item: { name: string; path: string }) => (
    <NavDropdown
      key={item.name}
      {...dropdownProps('industries', item.name, item.path)}
      anchor="bar"
      maxWidthClass="max-w-5xl"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-6 py-4 dark:border-white/10">
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-gray-900 dark:text-white">Industries we serve</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {INDUSTRIES.length} sectors, tailored solutions
          </p>
        </div>
        <Link
          to="/industries"
          onClick={closeAllDropdowns}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded text-sm font-semibold text-primary-600 transition-all hover:gap-2.5 hover:text-primary-700 dark:text-primary-400 ${focusRing}`}
        >
          View All <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-1 overflow-y-auto p-3 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind) => {
          const Icon = serviceIcon(ind.icon);
          return (
            <li key={ind.slug} className="flex">
              <Link
                to={`/industries/${ind.slug}`}
                onClick={closeAllDropdowns}
                title={ind.shortDescription}
                className={`${rowCls} w-full items-start`}
              >
                <IconTile Icon={Icon} gradient={ind.gradient} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold leading-snug text-gray-900 line-clamp-1 group-hover:text-primary-700 dark:text-gray-100 dark:group-hover:text-primary-300">
                    {ind.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-gray-500 line-clamp-2 dark:text-gray-400">
                    {ind.shortDescription}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className={footerBarCls}>
        <p className="text-sm text-gray-600 dark:text-gray-300">Don’t see your sector? We’ll tailor a solution.</p>
        <Link
          to="/contact"
          onClick={closeAllDropdowns}
          className={`inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${focusRing}`}
        >
          Discuss Your Industry <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </NavDropdown>
  );

  const renderProducts = (item: { name: string; path: string }) => (
    <NavDropdown
      key={item.name}
      {...dropdownProps('products', item.name, item.path)}
      anchor="bar"
      maxWidthClass="max-w-4xl"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-6 py-4 dark:border-white/10">
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-gray-900 dark:text-white">Software products</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {PRODUCTS.length} focused platforms, configurable to your workflow
          </p>
        </div>
        <Link
          to="/products"
          onClick={closeAllDropdowns}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded text-sm font-semibold text-primary-600 transition-all hover:gap-2.5 hover:text-primary-700 dark:text-primary-400 ${focusRing}`}
        >
          Explore All <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-1 overflow-y-auto p-3 sm:grid-cols-2">
        {PRODUCTS.map((p) => {
          const Icon = serviceIcon(p.icon);
          return (
            <li key={p.slug} className="flex">
              <Link
                to={`/products/${p.slug}`}
                onClick={closeAllDropdowns}
                title={p.tagline}
                className={`${rowCls} w-full items-start`}
              >
                <IconTile Icon={Icon} gradient={p.gradient} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold leading-snug text-gray-900 line-clamp-1 group-hover:text-primary-700 dark:text-gray-100 dark:group-hover:text-primary-300">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-gray-500 line-clamp-2 dark:text-gray-400">
                    {p.tagline}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className={footerBarCls}>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Not sure which product fits? We’ll guide you to the right one.
        </p>
        <Link
          to="/products"
          onClick={closeAllDropdowns}
          className={`group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${focusRing}`}
        >
          Explore All Products
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </NavDropdown>
  );

  /* ------------------------------- Render -------------------------------- */

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      {/* Click-outside backdrop while a desktop dropdown is open */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={closeAllDropdowns}
            className="fixed inset-0 hidden bg-secondary-950/20 dark:bg-black/45 lg:block"
          />
        )}
      </AnimatePresence>

      {/* Floating pill bar */}
      <div
        className={`relative mx-auto max-w-7xl rounded-2xl border border-gray-200/70 bg-white/90 backdrop-blur-xl transition-shadow duration-300 dark:border-white/10 dark:bg-gray-900/90 ${
          isScrolled ? 'shadow-2xl shadow-secondary-900/10 dark:shadow-black/40' : 'shadow-xl shadow-secondary-900/5'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:px-4 ${
            isScrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-[72px]'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            className={`flex shrink-0 items-center rounded-lg ${focusRing}`}
            aria-label="SoSapient home"
          >
            <img src={LOGO_URL} width={208} height={52} className="h-9 w-auto lg:h-10" alt="SoSapient logo" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary">
            {navItems.map((item) => {
              if (item.menu === 'about') return renderAbout(item);
              if (item.menu === 'services') return renderServices(item);
              if (item.menu === 'products') return renderProducts(item);
              if (item.menu === 'industries') return renderIndustries(item);
              if (item.menu === 'casestudies') return renderCaseStudies(item);
              if (item.menu === 'blog') return renderBlog(item);
              return (
                <Link key={item.name} to={item.path} className={triggerCls(isActive(item.path))}>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className={`hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-5 py-2.5 font-display text-sm font-bold text-white shadow-lg shadow-primary-600/25 transition hover:shadow-xl hover:brightness-110 sm:inline-flex ${focusRing}`}
            >
              Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              aria-pressed={theme === 'dark'}
              className={`rounded-full border border-gray-200 p-2.5 text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-600 ${focusRing}`}
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              className={`rounded-xl bg-gray-900 p-2.5 text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 lg:hidden ${focusRing}`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen mobile overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-white dark:bg-gray-950 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-100 px-4 dark:border-white/10">
              <Link to="/" onClick={() => setIsMenuOpen(false)} aria-label="SoSapient home" className={`rounded-lg ${focusRing}`}>
                <img src={LOGO_URL} width={176} height={44} className="h-8 w-auto" alt="SoSapient logo" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className={`rounded-xl bg-gray-900 p-2.5 text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 ${focusRing}`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto overscroll-contain px-4 pb-8 pt-2" aria-label="Mobile">
              {navItems.map((item) => {
                const menu = item.menu;
                const isOpen = menu !== undefined && mobileOpen === menu;
                const close = () => setIsMenuOpen(false);
                return (
                  <div key={item.name} className="border-b border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-2 py-1">
                      <Link
                        to={item.path}
                        onClick={close}
                        aria-current={isActive(item.path) ? 'page' : undefined}
                        className={`flex min-h-[48px] flex-1 items-center rounded-xl px-3 font-display text-xl font-bold tracking-tight transition-colors ${focusRing} ${
                          isActive(item.path)
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-gray-900 hover:text-primary-600 dark:text-white dark:hover:text-primary-400'
                        }`}
                      >
                        {item.name}
                      </Link>
                      {menu && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!isOpen) prefetchPreview(menu);
                            setMobileOpen(isOpen ? null : menu);
                          }}
                          aria-expanded={isOpen}
                          aria-controls={`m-${menu}`}
                          aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${item.name} submenu`}
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200 dark:bg-white/10 dark:text-gray-200 ${focusRing}`}
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>

                    {menu && (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`m-${menu}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 space-y-1 border-l border-gray-200 pb-4 pl-2 dark:border-white/10">
                              {menu === 'about' &&
                                aboutMenuItems.map((sub) => (
                                  <MobileSubLink
                                    key={sub.path}
                                    to={sub.path}
                                    close={close}
                                    icon={<sub.Icon className="h-4 w-4" aria-hidden="true" />}
                                    gradient={sub.gradient}
                                    title={sub.name}
                                    sub={sub.description}
                                  />
                                ))}

                              {menu === 'casestudies' && (
                                <>
                                  <MobileSubLink
                                    to="/case-studies"
                                    close={close}
                                    title="View All Case Studies"
                                    badge={casePreview && casePreview.total > 0 ? String(casePreview.total) : undefined}
                                    strong
                                  />
                                  {casePreview?.items.map((it) => (
                                    <MobileSubLink
                                      key={it.key}
                                      to={it.to}
                                      close={close}
                                      title={it.title}
                                      sub={it.meta}
                                      icon={
                                        it.image ? (
                                          <img src={it.image} alt="" className="h-8 w-8 rounded-lg object-cover" />
                                        ) : (
                                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                                        )
                                      }
                                      gradient={it.gradient || 'from-secondary-600 to-primary-600'}
                                    />
                                  ))}
                                  {caseStatus === 'loading' && (
                                    <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">
                                      Loading latest case studies…
                                    </p>
                                  )}
                                  {caseStatus === 'done' && (!casePreview || casePreview.items.length === 0) && (
                                    <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">
                                      New case studies are coming soon.
                                    </p>
                                  )}
                                </>
                              )}

                              {menu === 'blog' && (
                                <>
                                  <MobileSubLink
                                    to="/blog"
                                    close={close}
                                    title="View All Blog Posts"
                                    badge={blogPreview && blogPreview.total > 0 ? String(blogPreview.total) : undefined}
                                    strong
                                  />
                                  {blogPreview?.items.map((it) => (
                                    <MobileSubLink
                                      key={it.key}
                                      to={it.to}
                                      close={close}
                                      title={it.title}
                                      sub={it.meta}
                                      icon={
                                        it.image ? (
                                          <img src={it.image} alt="" className="h-8 w-8 rounded-lg object-cover" />
                                        ) : (
                                          <Newspaper className="h-4 w-4" aria-hidden="true" />
                                        )
                                      }
                                      gradient="from-primary-600 to-secondary-600"
                                    />
                                  ))}
                                  {blogStatus === 'loading' && (
                                    <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">
                                      Loading latest posts…
                                    </p>
                                  )}
                                  {blogStatus === 'done' && (!blogPreview || blogPreview.items.length === 0) && (
                                    <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">
                                      Fresh posts are on the way.
                                    </p>
                                  )}
                                </>
                              )}

                              {menu === 'services' && (
                                <>
                                  <MobileSubLink
                                    to="/services"
                                    close={close}
                                    title="View All Services"
                                    badge={String(SERVICES.length)}
                                    strong
                                  />
                                  <div>
                                    <p className="px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                                      Engineering Domains
                                    </p>
                                    <div className="space-y-1">
                                      {DOMAIN_PAGES.map((d) => {
                                        const Icon = DOMAIN_ICONS[d.icon];
                                        return (
                                          <MobileSubLink
                                            key={d.slug}
                                            to={`/engineering-domains/${d.slug}`}
                                            close={close}
                                            icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                                            gradient={d.gradient}
                                            title={d.name}
                                            sub={d.headline}
                                          />
                                        );
                                      })}
                                    </div>
                                  </div>
                                  {SERVICE_CATEGORIES.map((cat) => (
                                    <div key={cat.id}>
                                      <p className="px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                                        {cat.label}
                                      </p>
                                      <div className="space-y-1">
                                        {servicesByCategory(cat.id).map((s) => {
                                          const Icon = serviceIcon(s.icon);
                                          return (
                                            <MobileSubLink
                                              key={s.slug}
                                              to={`/services/${s.slug}`}
                                              close={close}
                                              icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                                              gradient={s.gradient}
                                              title={s.name}
                                              sub={s.shortDescription}
                                            />
                                          );
                                        })}
                                      </div>
                                    </div>
                                  ))}
                                </>
                              )}

                              {menu === 'products' && (
                                <>
                                  <MobileSubLink
                                    to="/products"
                                    close={close}
                                    title="Explore All Products"
                                    badge={String(PRODUCTS.length)}
                                    strong
                                  />
                                  {PRODUCTS.map((p) => {
                                    const Icon = serviceIcon(p.icon);
                                    return (
                                      <MobileSubLink
                                        key={p.slug}
                                        to={`/products/${p.slug}`}
                                        close={close}
                                        icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                                        gradient={p.gradient}
                                        title={p.name}
                                        sub={p.tagline}
                                      />
                                    );
                                  })}
                                </>
                              )}

                              {menu === 'industries' && (
                                <>
                                  <MobileSubLink
                                    to="/industries"
                                    close={close}
                                    title="View All Industries"
                                    badge={String(INDUSTRIES.length)}
                                    strong
                                  />
                                  {INDUSTRIES.map((ind) => {
                                    const Icon = serviceIcon(ind.icon);
                                    return (
                                      <MobileSubLink
                                        key={ind.slug}
                                        to={`/industries/${ind.slug}`}
                                        close={close}
                                        icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                                        gradient={ind.gradient}
                                        title={ind.name}
                                        sub={ind.shortDescription}
                                      />
                                    );
                                  })}
                                </>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}

              <div className="pt-6">
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 py-3 font-display text-base font-bold text-white shadow-lg ${focusRing}`}
                >
                  Get in Touch <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <div className="mt-5 flex items-center justify-center gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`SoSapient on ${s.label}`}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-primary-600 hover:text-white dark:bg-white/10 dark:text-gray-300 ${focusRing}`}
                    >
                      <s.Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

const MobileSubLink: React.FC<{
  to: string;
  close: () => void;
  title: string;
  sub?: string;
  icon?: React.ReactNode;
  gradient?: string;
  badge?: string;
  strong?: boolean;
}> = ({ to, close, title, sub, icon, gradient, badge, strong }) => (
  <Link
    to={to}
    onClick={close}
    className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${focusRing} ${
      strong
        ? 'bg-primary-50 font-bold text-primary-700 dark:bg-primary-800/30 dark:text-primary-300'
        : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600 dark:text-gray-300 dark:hover:bg-white/5'
    }`}
  >
    {icon && gradient && (
      <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white shadow-sm`}>
        {icon}
      </span>
    )}
    <span className="min-w-0 flex-1">
      <span className="block truncate font-semibold">{title}</span>
      {sub && <span className="block truncate text-xs text-gray-500 dark:text-gray-400">{sub}</span>}
    </span>
    {badge && (
      <span className="rounded-full bg-primary-600 px-2 py-0.5 text-[11px] font-bold text-white">{badge}</span>
    )}
  </Link>
);

export default Header;