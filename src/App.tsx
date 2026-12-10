import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { trackPageView } from './utils/analytics';

const RouteTracker: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);
  return null;
};
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute, { RequireAuth, SectionAccess } from './components/Layout/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import Home from './pages/Home';
import { CITY_LANDING_SLUGS } from './data/cityPages';
import { COUNTRY_LANDING_SLUGS } from './data/countryPages';
import { DOMAIN_LANDING_SLUGS } from './data/domainPages';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Heavy / rarely-visited pages are code-split so the first paint
// (including /login and /signup) doesn't wait for them in dev or prod.
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/Blogs/BlogPost'));
const BlogAdmin = lazy(() => import('./pages/BlogAdmin'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const CareerTable = lazy(() => import('./components/CareerTable'));
const ContactTable = lazy(() => import('./components/ContactTable'));
const SubscriberTable = lazy(() => import('./components/SubscriberTable'));
const Portfolio = lazy(() => import('./components/Portfolio/Portfolio'));
const JobAdmin = lazy(() => import('./pages/JobAdmin'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ThankYou = lazy(() => import('./pages/ThankYou'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cookies = lazy(() => import('./pages/Cookies'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const ProductsPage = lazy(() => import('./pages/products/ProductsPage'));
const ProductDetail = lazy(() => import('./pages/products/ProductDetail'));
const Industries = lazy(() => import('./pages/Industries'));
const IndustryDetail = lazy(() => import('./pages/IndustryDetail'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const CaseStudyDetails = lazy(() => import('./pages/CaseStudyDetails'));
const TrainingList = lazy(() => import('./pages/training/TrainingList'));
const TrainingDetails = lazy(() => import('./pages/training/TrainingDetails'));
const CaseStudiesPage = lazy(() => import('./pages/admin/CaseStudiesPage'));
const CaseStudyNewPage = lazy(() => import('./pages/admin/CaseStudyNewPage'));
const CaseStudyDetailPage = lazy(() => import('./pages/admin/CaseStudyDetailPage'));
const CaseStudyEditPage = lazy(() => import('./pages/admin/CaseStudyEditPage'));
const CertificatesPage = lazy(() => import('./pages/admin/CertificatesPage'));
const CertificateNewPage = lazy(() => import('./pages/admin/CertificateNewPage'));
const CertificateDetailPage = lazy(() => import('./pages/admin/CertificateDetailPage'));
const CertificateEditPage = lazy(() => import('./pages/admin/CertificateEditPage'));
const LeadsPage = lazy(() => import('./pages/admin/LeadsPage'));
const LeadNewPage = lazy(() => import('./pages/admin/LeadNewPage'));
const LeadDetailPage = lazy(() => import('./pages/admin/LeadDetailPage'));
const LeadEditPage = lazy(() => import('./pages/admin/LeadEditPage'));
const LeadImportPage = lazy(() => import('./pages/admin/LeadImportPage'));
const DealsPage = lazy(() => import('./pages/admin/DealsPage'));
const TrainingPage = lazy(() => import('./pages/admin/TrainingPage'));
const TrainingNewPage = lazy(() => import('./pages/admin/TrainingNewPage'));
const TrainingEditPage = lazy(() => import('./pages/admin/TrainingEditPage'));
const TrainingDetailPage = lazy(() => import('./pages/admin/TrainingDetailPage'));
const PaymentPage = lazy(() => import('./pages/training/PaymentPage'));
const CandidatePage = lazy(() => import('./pages/admin/CandidatePage'));
const UserManagementPage = lazy(() => import('./pages/admin/UserManagementPage'));
const CertificateVerify = lazy(() => import('./pages/CertificateVerify'));
// Local landing pages (Step 6). Explicit routes — a single catch-all
// `:slug` at this level would swallow other top-level paths and shadow
// NotFound. Slugs must match STATIC_ROUTES in scripts/lib/routes.mjs and
// src/data/locations.ts.
const LocationPage = lazy(() => import('./pages/LocationPage'));
const LOCATION_SLUGS = [
  'it-company-indore',
  'ai-company-indore',
  'software-development-indore',
  'ai-automation-indore',
  'it-company-ujjain',
  'ai-company-ujjain',
  'software-development-ujjain',
  'it-company-bhopal',
  'ai-company-bhopal',
];

// Bespoke city landing pages — explicit paths only (no catch-all, so NotFound
// still works). Slugs must match STATIC_ROUTES in scripts/lib/routes.mjs.
// Add future cities here (and to routes.mjs) as separate lazy routes.
const UjjainLanding = lazy(() => import('./pages/UjjainLanding'));
const IndoreLanding = lazy(() => import('./pages/IndoreLanding'));
// Template city pages — slugs come from src/data/cityPages.ts (single source).
const CityLanding = lazy(() => import('./pages/CityLanding'));

// Country landing pages — src/pages/countries/ (one file per country).
// Explicit paths only (no catch-all, so NotFound still works). Slugs must
// match STATIC_ROUTES in scripts/lib/routes.mjs; set `path` in
// src/data/countries.ts so the footer links to it. Add future countries here.
const IndiaLanding = lazy(() => import('./pages/countries/IndiaLanding'));
const CountryLanding = lazy(() => import('./pages/countries/CountryLanding'));
const DomainLanding = lazy(() => import('./pages/domains/DomainLanding'));

const RouteFallback: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center text-gray-500">Loading…</div>
);


function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="font-inter">
            <RouteTracker />
            <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="services" element={<Services />} />
                  <Route path="services/:slug" element={<ServiceDetail />} />
                  <Route path="products" element={<ProductsPage />} />
                  <Route path="products/:slug" element={<ProductDetail />} />
                  <Route path="industries" element={<Industries />} />
                  <Route path="industries/:slug" element={<IndustryDetail />} />
                  <Route path="blog" element={<Blog />} />
                  <Route path="blog/:slug" element={<BlogPost />} />
                  <Route path="case-studies" element={<CaseStudies />} />
                  <Route path="case-studies/:slug" element={<CaseStudyDetails />} />
                  <Route path="careers" element={<Careers />} />
                  <Route path="careers/:slug" element={<JobDetails />} />
                  <Route path="training" element={<TrainingList />} />
                  <Route path="training/:slug" element={<TrainingDetails />} />
                  <Route path="training/payment/:enrollmentId" element={<PaymentPage />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="portfolio" element={<Portfolio />} />
                  <Route path="thank-you" element={<ThankYou />} />
                  <Route path="privacy" element={<Privacy />} />
                  <Route path="terms" element={<Terms />} />
                  <Route path="cookies" element={<Cookies />} />
                  {/* Local landing pages — exact slugs only (see LOCATION_SLUGS) */}
                  {LOCATION_SLUGS.map((slug) => (
                    <Route key={slug} path={slug} element={<LocationPage />} />
                  ))}
                  {/* Bespoke city pages. See src/pages/*Landing.tsx */}
                  <Route path="software-company-in-ujjain" element={<UjjainLanding />} />
                  <Route path="software-company-in-indore" element={<IndoreLanding />} />
                  {/* Template city pages — explicit slugs from src/data/cityPages.ts */}
                  {CITY_LANDING_SLUGS.map((slug) => (
                    <Route key={slug} path={`software-company-in-${slug}`} element={<CityLanding />} />
                  ))}
                  {/* Country landing pages — src/pages/countries/ (see src/data/countries.ts) */}
                  <Route path="india" element={<IndiaLanding />} />
                  {/* Template country pages — explicit slugs from src/data/countryPages.ts */}
                  {COUNTRY_LANDING_SLUGS.map((slug) => (
                    <Route key={slug} path={slug} element={<CountryLanding />} />
                  ))}
                  {/* Engineering domain pages — src/pages/domains/ (see src/data/domainPages.ts) */}
                  {DOMAIN_LANDING_SLUGS.map((slug) => (
                    <Route key={slug} path={`engineering-domains/${slug}`} element={<DomainLanding />} />
                  ))}
                  {/* Self profile for any authenticated role (ADMIN and USER) */}
                  <Route path="profile" element={<RequireAuth><Profile /></RequireAuth>} />
                </Route>

                {/* Auth pages render standalone without site header/footer */}
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />


                {/* Legacy API-key login removed: redirect to JWT login */}
                <Route path="admin-login" element={<Navigate to="/login" replace />} />

                {/* Unified admin panel (JWT + ADMIN role, own layout) */}
                <Route path="admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="contact-table" element={<SectionAccess section="contact-table" Component={ContactTable} />} />
                  <Route path="career-table" element={<SectionAccess section="career-table" Component={CareerTable} />} />
                  <Route path="subscriber-table" element={<SubscriberTable />} />
                  <Route path="blog-admin" element={<BlogAdmin />} />
                  <Route path="job-admin" element={<SectionAccess section="job-admin" Component={JobAdmin} />} />
                  <Route path="case-studies" element={<CaseStudiesPage />} />
                  <Route path="case-studies/new" element={<CaseStudyNewPage />} />
                  <Route path="case-studies/:id" element={<CaseStudyDetailPage />} />
                  <Route path="case-studies/:id/edit" element={<CaseStudyEditPage />} />
                  <Route path="certificates" element={<CertificatesPage />} />
                  <Route path="certificates/new" element={<CertificateNewPage />} />
                  <Route path="certificates/:certificateId" element={<CertificateDetailPage />} />
                  <Route path="certificates/:certificateId/edit" element={<CertificateEditPage />} />
                  <Route path="leads" element={<SectionAccess section="leads" Component={LeadsPage} />} />
                  <Route path="leads/new" element={<SectionAccess section="leads" Component={LeadNewPage} />} />
                  <Route path="leads/import" element={<SectionAccess section="leads" Component={LeadImportPage} />} />
                  <Route path="leads/:id" element={<SectionAccess section="leads" Component={LeadDetailPage} />} />
                  <Route path="leads/:id/edit" element={<SectionAccess section="leads" Component={LeadEditPage} />} />
                  <Route path="deals" element={<SectionAccess section="deals" Component={DealsPage} />} />
                  <Route path="trainings" element={<TrainingPage />} />
                  <Route path="trainings/new" element={<TrainingNewPage />} />
                  <Route path="trainings/:id" element={<TrainingDetailPage />} />
                  <Route path="trainings/:id/edit" element={<TrainingEditPage />} />
                  <Route path="candidates" element={<CandidatePage />} />
                  <Route path="users" element={<SectionAccess section="users" Component={UserManagementPage} />} />
                  <Route path="profile" element={<AdminProfile />} />
                </Route>

                {/* Public certificate verification (no login). Preferred canonical path: */}
                <Route path="verify/:candidateSlug/:certificateId" element={<CertificateVerify />} />
                {/* Legacy 2-segment verification URLs (kept for issued links/QR codes) */}
                <Route path=":candidateSlug/:certificateId" element={<CertificateVerify />} />

                {/* Legacy top-level admin paths redirect into the panel (must precede catch-all) */}
                <Route path="contact-table" element={<Navigate to="/admin/contact-table" replace />} />
                <Route path="career-table" element={<Navigate to="/admin/career-table" replace />} />
                <Route path="subscriber-table" element={<Navigate to="/admin/subscriber-table" replace />} />
                <Route path="blog-admin" element={<Navigate to="/admin/blog-admin" replace />} />
                <Route path="job-admin" element={<Navigate to="/admin/job-admin" replace />} />

                {/* Catch-all 404 (absolute last: only unmatched URLs land here).
                    Note: SPA hosts serve index.html with HTTP 200, so crawlers see
                    200 + noindex; true 404 status requires host-level config. */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
            </Suspense>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
