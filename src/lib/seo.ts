// SEO helpers — single source of truth for meta tags, canonical URLs and JSON-LD.
export const SITE_NAME = 'Kallazhagar Technologies';
export const SITE_DESCRIPTION =
  'Digital engineering, intelligent applications and automated business solutions that turn ambitious ideas into real business outcomes.';
export const DEFAULT_IMAGE = '/images/og-default.png';

function env(key: string, fallback: string): string {
  const v = (import.meta.env as Record<string, string | undefined>)[key];
  return v ?? fallback;
}

export function siteUrl(): string {
  return env('VITE_SITE_URL', 'http://localhost:5173').replace(/\/$/, '');
}

export function canonicalUrl(path: string): string {
  return `${siteUrl()}${path}`;
}

export function jsonLd(ld: Record<string, unknown>): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    ...ld,
  });
}

/** Organization schema (homepage + all pages). */
export function organizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl(),
    logo: `${siteUrl()}${DEFAULT_IMAGE}`,
    description: SITE_DESCRIPTION,
    sameAs: ['https://www.linkedin.com', 'https://www.instagram.com', 'https://www.facebook.com'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91 98765 43210',
      contactType: 'customer service',
      availableLanguage: 'en',
    },
  };
}

/** WebSite schema with search action. */
export function websiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl(),
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl()}/contact?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/** Service schema for /services/:slug pages. */
export function serviceSchema(params: {
  name: string;
  description: string;
  url: string;
  provider: string;
}): Record<string, unknown> {
  return {
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: params.url,
    provider: {
      '@type': 'Organization',
      name: params.provider,
      url: siteUrl(),
    },
  };
}

/** Article schema for /blog/:slug pages. */
export function articleSchema(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  author: string;
}): Record<string, unknown> {
  return {
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    url: params.url,
    datePublished: params.datePublished,
    dateModified: params.datePublished,
    author: {
      '@type': 'Organization',
      name: params.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl(),
    },
  };
}

/** BreadcrumbList schema. */
export function breadcrumbSchema(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
