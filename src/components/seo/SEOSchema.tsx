import React from 'react';
import { CITY_PAGES } from '../../data/cityPages';
import { COUNTRY_AREA_SERVED } from '../../data/countryPages';

const SITE_URL = 'https://sosapient.in';

/**
 * Canonical facts — keep in sync with public/llms.txt and the Contact page.
 * Ujjain is the head office (HQ) — the only office. Every other city listed
 * in areaServed (Indore, Bhopal, the 28 template cities, Dubai) is a service
 * area: clients are served there, but no office exists outside Ujjain.
 * Never add addresses, ratings or reviews that are not publicly true.
 */
const HQ_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Anand Nagar, Vasant Vihar',
  addressLocality: 'Ujjain',
  addressRegion: 'Madhya Pradesh',
  postalCode: '456010',
  addressCountry: 'IN'
};

const SUPPORT_PHONE = '+91-9685533878';

// GEO: every service area from src/data/cityPages.ts (28 template cities),
// plus the two bespoke pages. Dubai is outside India, so the country suffix
// is added only for Indian addresses.
const CITY_AREA_SERVED: string[] = CITY_PAGES.map((c) =>
  `${c.name}, ${c.region}${c.region === 'United Arab Emirates' ? '' : ', India'}`
);

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'SoSapient',
  url: SITE_URL,
  logo: `${SITE_URL}/logo/Dlogo.png`,
  // Head-office address is the canonical Organization address.
  address: HQ_ADDRESS,
  areaServed: [
    'Ujjain, Madhya Pradesh, India',
    'Indore, Madhya Pradesh, India',
    ...CITY_AREA_SERVED,
    // Country landing pages (src/data/countryPages.ts) — service areas only,
    // delivered remotely from the Ujjain head office.
    ...COUNTRY_AREA_SERVED,
    'Madhya Pradesh, India',
    'India',
    'Worldwide'
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61553017931533',
    'https://x.com/SoSapient_tech',
    'https://www.linkedin.com/company/100043699/',
    'https://www.instagram.com/sosapient/'
  ]
};

// Real, verified physical office → LocalBusiness requirements are met.
// (No Indore node: Indore is a service area, not an office.)
const UJJAIN_OFFICE = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#office-ujjain`,
  name: 'SoSapient — Ujjain Office (HQ)',
  description: 'Head office of SoSapient, an IT and AI solutions company in Ujjain, Madhya Pradesh, India.',
  url: SITE_URL,
  telephone: SUPPORT_PHONE,
  address: HQ_ADDRESS,
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
  areaServed: ['Ujjain, Madhya Pradesh, India', 'Madhya Pradesh, India', 'India']
};

const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'SoSapient',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/blog?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
};

interface SEOSchemaProps {
  pageType?: 'about' | 'contact' | 'careers' | 'services' | 'industry' | 'training' | 'privacy' | 'terms' | 'cookies' | 'blog' | 'service' | 'country';
  pageUrl?: string;
  pageTitle?: string;
  pageDescription?: string;
  breadcrumbItems?: Array<{ position: number; name: string; item: string }>;
}

const SEOSchema: React.FC<SEOSchemaProps> = ({
  pageType,
  pageUrl,
  pageTitle,
  pageDescription,
  breadcrumbItems
}) => {
  const scripts: React.ReactNode[] = [];

  // Organization schema (consistent identity, referenced by page schemas)
  scripts.push(
    <script key="organization" type="application/ld+json">
      {JSON.stringify(ORGANIZATION)}
    </script>
  );

  // Real head-office LocalBusiness node
  scripts.push(
    <script key="office-ujjain" type="application/ld+json">
      {JSON.stringify(UJJAIN_OFFICE)}
    </script>
  );

  // WebSite schema
  scripts.push(
    <script key="website" type="application/ld+json">
      {JSON.stringify(WEBSITE)}
    </script>
  );

  // WebPage schema for content pages
  if (pageType && pageUrl && pageTitle) {
    scripts.push(
      <script key="webpage" type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          name: pageTitle,
          description: pageDescription,
          url: pageUrl,
          isPartOf: {
            '@id': `${SITE_URL}/#website`
          },
          publisher: {
            '@id': `${SITE_URL}/#organization`
          }
        })}
      </script>
    );
  }

  // BreadcrumbList
  if (breadcrumbItems && breadcrumbItems.length > 0) {
    scripts.push(
      <script key="breadcrumb" type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems
        })}
      </script>
    );
  }

  return <>{scripts}</>;
};

export default SEOSchema;
