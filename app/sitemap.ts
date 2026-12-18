import type { MetadataRoute } from 'next';
import { site } from '@/lib/metadata';
import { blogPosts } from './blog/data';
import { services } from './services/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/services',
    ...services.map((s) => '/services/' + s.slug),
    '/blog',
    ...blogPosts.map((p) => '/blog/' + p.slug),
    '/contact',
  ].map((path) => ({ url: site + path }));
}
