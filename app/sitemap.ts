import type { MetadataRoute } from 'next';
import { blogPosts } from './blog/data';
import { services } from './services/data';
import { articlePage, pages, servicePage, site } from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(pages), ...services.map(servicePage), ...blogPosts.map(articlePage)].map(
    ({ path }) => ({ url: new URL(path, site).href }),
  );
}
