import type { MetadataRoute } from 'next';
import { site } from '@/lib/metadata';

export default function robots(): MetadataRoute.Robots {
  const access = { allow: '/', disallow: ['/api/', '/admin/', '/private/'] };
  return {
    rules: [
      { userAgent: '*', ...access },
      { userAgent: 'OAI-SearchBot', ...access },
    ],
    sitemap: site + '/sitemap.xml',
  };
}
