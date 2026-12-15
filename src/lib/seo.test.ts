import { describe, it, expect } from 'vitest';
import { canonicalUrl, jsonLd, organizationSchema, websiteSchema } from './seo';

describe('canonicalUrl', () => {
  it('builds a canonical URL from a path', () => {
    expect(canonicalUrl('/services/seo-digital-growth')).toBe(
      'http://localhost:5173/services/seo-digital-growth',
    );
    expect(canonicalUrl('/')).toBe('http://localhost:5173/');
  });
});

describe('jsonLd', () => {
  it('wraps payload with @context', () => {
    const ld = jsonLd({ '@type': 'Organization', name: 'Kallazhagar Technologies' });
    const parsed = JSON.parse(ld);
    expect(parsed['@context']).toBe('https://schema.org');
    expect(parsed['@type']).toBe('Organization');
    expect(parsed.name).toBe('Kallazhagar Technologies');
  });
});

describe('organizationSchema', () => {
  it('returns an Organization with name, url and logo', () => {
    const org = organizationSchema();
    expect(org['@type']).toBe('Organization');
    expect(org.name).toBe('Kallazhagar Technologies');
    expect(org.url).toBe('http://localhost:5173');
  });
});

describe('websiteSchema', () => {
  it('returns a WebSite with search action', () => {
    const ws = websiteSchema();
    expect(ws['@type']).toBe('WebSite');
    expect(ws.name).toBe('Kallazhagar Technologies');
  });
});
