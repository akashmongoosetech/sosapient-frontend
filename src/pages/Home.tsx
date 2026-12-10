import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Home/Hero';
import Services from '../components/Home/Services';
import TechStack from '../components/Home/TechStack';
import Testimonials from '../components/Home/Testimonials';
import BlogPreview from '../components/Home/BlogPreview';
import CTA from '../components/Home/CTA';
import ProcessSection from '../components/Home/ProcessSection';
import FaqSection from '../components/Home/FaqSection';
import ValueProp from '../components/Home/ValueProp';
import AiAutomation from '../components/Home/AiAutomation';
import IndustriesGrid from '../components/Home/IndustriesGrid';
import WhyUs from '../components/Home/WhyUs';
import TechEcosystem from '../components/Home/TechEcosystem';
import HomeCaseStudies from '../components/Home/HomeCaseStudies';
import Outcomes from '../components/Home/Outcomes';
import SEOSchema from '../components/seo/SEOSchema';

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Full Stack Web Development & AI Solutions | SoSapient</title>
        <meta name="description" content="SoSapient builds MERN stack apps, AI chatbots & automation, CRM/ERP software, plus SEO and social media growth — from Ujjain, India, for clients in Indore and worldwide." />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://sosapient.in/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content="Full Stack Web Development & AI Solutions | SoSapient" />
        <meta property="og:description" content="SoSapient builds MERN stack apps, AI chatbots & automation, CRM/ERP software, plus SEO and social media growth — from Ujjain, India, for clients in Indore and worldwide." />
        <meta property="og:url" content="https://sosapient.in/" />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content="SoSapient — Web Development & AI Solutions" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Full Stack Web Development & AI Solutions | SoSapient" />
        <meta name="twitter:description" content="SoSapient builds MERN stack apps, AI chatbots & automation, CRM/ERP software, plus SEO and social media growth — from Ujjain, India, for clients in Indore and worldwide." />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta name="twitter:image:alt" content="SoSapient — Web Development & AI Solutions" />
      </Helmet>
      {/* Single source of truth for Organization/WebSite/WebPage schema —
          the duplicate inline Organization node previously emitted here was
          removed to avoid entity fragmentation. No BreadcrumbList is emitted
          for the homepage: a one-level crumb ("Home") is not eligible for
          Google's breadcrumb rich results, so declaring it only produced the
          "Invalid object type for field itemListElement" report. */}
      <SEOSchema
        pageType="about"
        pageUrl="https://sosapient.in/"
        pageTitle="Full Stack Web Development & AI Solutions | SoSapient"
        pageDescription="SoSapient builds MERN stack apps, AI chatbots & automation, CRM/ERP software, plus SEO and social media growth — from Ujjain, India, for clients in Indore and worldwide."
      />
      <Hero />
      <TechStack />
      <ValueProp />
      <Services />
      <AiAutomation />
      <IndustriesGrid />
      <WhyUs />
      <TechEcosystem />
      <HomeCaseStudies />
      <ProcessSection />
      <Outcomes />
      <Testimonials />
      <BlogPreview />
      <FaqSection />
      <CTA />
    </>
  );
};

export default Home;