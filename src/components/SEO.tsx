import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

export function SEO({ title, description, path = '' }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
    document.title = fullTitle;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const attrName = selector.includes('property=') ? 'property' : 'name';
        const match = selector.match(/["']([^"']+)["']/);
        if (match) {
          el.setAttribute(attrName, match[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attribute, value);
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', fullTitle);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[name="twitter:title"]', 'content', fullTitle);
    updateMeta('meta[name="twitter:description"]', 'content', description);

    if (path) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${siteConfig.siteUrl}${path}`;
    }
  }, [title, description, path]);

  return null;
}
