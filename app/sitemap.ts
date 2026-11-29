import type { MetadataRoute } from 'next';
import { pageUrl, sitemapPages } from './page-details';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages.map(name => ({ url: pageUrl(name) }));
}
