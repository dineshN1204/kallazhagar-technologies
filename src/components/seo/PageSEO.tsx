import { useEffect } from 'react';
import { canonicalUrl, jsonLd, organizationSchema, websiteSchema } from '@/lib/seo';

type PageSEOProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article' | 'service' | 'product';
  breadcrumbs?: { name: string; url: string }[];
  ld?: Record<string, unknown>;
};

export default function PageSEO({
  title,
  description,
  path,
  image,
  type = 'website',
  breadcrumbs,
  ld: extraLd,
}: PageSEOProps) {
  useEffect(() => {
    const head = document.head;
    const html = document.documentElement;
    html.setAttribute('lang', 'en');

    // Page title
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const prevTitle = head.querySelector('title');
    if (prevTitle) prevTitle.textContent = fullTitle;
    else {
      const t = document.createElement('title');
      t.textContent = fullTitle;
      head.appendChild(t);
    }

    const canonical = canonicalUrl(path);

    // Helper to set or replace a meta tag, matched by a single unique attribute
    const setMeta = (keyAttr: 'name' | 'property' | 'rel', keyVal: string, attrs: Record<string, string>) => {
      const existing = head.querySelector(`meta[${keyAttr}="${keyVal}"]`);
      if (existing) {
        Object.entries(attrs).forEach(([k, v]) => existing.setAttribute(k, v));
        return existing as HTMLElement;
      }
      const el = document.createElement('meta');
      el.setAttribute(keyAttr, keyVal);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      head.appendChild(el);
      return el;
    };

    const created: Element[] = [];

    // description
    created.push(setMeta('name', 'description', { content: description }));
    // canonical (link tag)
    {
      const existing = head.querySelector('link[rel="canonical"]');
      if (existing) existing.setAttribute('href', canonical);
      else {
        const el = document.createElement('link');
        el.rel = 'canonical';
        el.href = canonical;
        head.appendChild(el);
        created.push(el);
      }
    }
    // Open Graph
    created.push(setMeta('property', 'og:title', { content: fullTitle }));
    created.push(setMeta('property', 'og:description', { content: description }));
    created.push(setMeta('property', 'og:type', { content: type === 'article' ? 'article' : 'website' }));
    created.push(setMeta('property', 'og:url', { content: canonical }));
    created.push(setMeta('property', 'og:site_name', { content: SITE_NAME }));
    if (image) created.push(setMeta('property', 'og:image', { content: image }));
    // Twitter
    created.push(setMeta('name', 'twitter:card', { content: 'summary_large_image' }));
    created.push(setMeta('name', 'twitter:title', { content: fullTitle }));
    created.push(setMeta('name', 'twitter:description', { content: description }));

    // JSON-LD — clear previous, then inject current set
    head.querySelectorAll('script[type="application/ld+json"][data-seo]').forEach((el) => head.removeChild(el));
    const ldList: Record<string, unknown>[] = [organizationSchema(), websiteSchema()];
    if (extraLd) ldList.push(extraLd);
    ldList.forEach((ld) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'true');
      script.textContent = jsonLd(ld);
      head.appendChild(script);
      created.push(script);
    });

    return () => {
      created.forEach((el) => {
        if (el.parentNode === head) head.removeChild(el);
      });
    };
  }, [title, description, path, image, type, breadcrumbs, extraLd]);

  return null;
}

const SITE_NAME = 'Kallazhagar Technologies';
