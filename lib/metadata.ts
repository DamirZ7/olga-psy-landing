import type { Metadata } from 'next';

export const site = 'https://mental-balance.ru';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = path === '/' ? title : title + ' | Ольга Жалтырова';
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      locale: 'ru_RU',
      siteName: 'Ольга Жалтырова',
      images: ['/images/meadow.webp'],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/images/meadow.webp'],
    },
  };
}
