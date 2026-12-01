import React from 'react';

const SITE_URL = 'https://sosapient.in';

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'SoSapient',
  url: SITE_URL,
  logo: `${SITE_URL}/logo/Dlogo.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ujjain',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN'
  },
  areaServed: ['Ujjain, Madhya Pradesh, India', 'Worldwide'],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61553017931533',
    'https://x.com/SoSapient_tech',
    'https://www.linkedin.com/company/100043699/',
    'https://www.instagram.com/sosapient/'
  ]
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
  pageType?: 'about' | 'contact' | 'careers' | 'services' | 'industry' | 'training' | 'privacy' | 'terms' | 'cookies' | 'blog' | 'service';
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
