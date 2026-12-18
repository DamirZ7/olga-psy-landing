import type { Metadata } from 'next';
import type { BlogPost } from '@/app/blog/data';
import type { Service } from '@/app/services/data';

export const site = 'https://mental-balance.ru';
export const name = 'Ольга Жалтырова';
export const profile = site + '/about';
export const portrait = site + '/images/logo_3.jpg';
export const meadow = site + '/images/meadow.webp';

export const pages = {
  home: {
    path: '/',
    title: 'Ольга Жалтырова — психолог-консультант',
    description:
      'Индивидуальные консультации психолога Ольги Жалтыровой по вопросам отношений, тревоги, выгорания и самооценки. Полимодальный подход. Как проходит встреча и как записаться.',
  },
  about: {
    path: '/about',
    title: 'О психологе и полимодальном подходе',
    description:
      'Ольга Жалтырова рассказывает, с какими вопросами к ней обращаются, как она сочетает методы в работе и с чего можно начать разговор.',
  },
  services: {
    path: '/services',
    title: 'Индивидуальные консультации психолога',
    description:
      'С какими вопросами можно обратиться к Ольге Жалтыровой? Отношения, тревога, выгорание, самооценка, горе и потеря интереса. Примеры ситуаций и ход встречи.',
  },
  blog: {
    path: '/blog',
    title: 'Блог психолога об отношениях, тревоге и заботе о себе',
    description:
      'Статьи Ольги Жалтыровой о личных границах, тревоге, самооценке и выгорании. Примеры из повседневной жизни и вопросы для размышления.',
  },
  contact: {
    path: '/contact',
    title: 'Контакты и запись на консультацию психолога',
    description:
      'Как связаться с психологом Ольгой Жалтыровой и согласовать время, формат и стоимость встречи. Telegram, WhatsApp, MAX, электронная почта и форма записи.',
  },
  faq: {
    path: '/faq',
    title: 'Вопросы о первой консультации психолога',
    description:
      'Как подготовиться к встрече, что такое полимодальный подход, как узнать стоимость и что написать психологу при записи.',
  },
  terms: {
    path: '/terms',
    title: 'Условия записи на консультацию',
    description:
      'Как договориться с Ольгой Жалтыровой о формате, длительности, стоимости и времени индивидуальной консультации.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Конфиденциальность и данные на сайте',
    description:
      'Какие данные передаются при записи через сайт, как доставляется сообщение и куда направить вопрос о своих данных.',
  },
} as const;

export function articlePage(post: BlogPost) {
  return { path: '/blog/' + post.slug, title: post.title, description: post.excerpt, post };
}

export function servicePage(service: Service) {
  return {
    path: '/services/' + service.slug,
    title: service.searchTitle,
    description: service.description,
    service,
  };
}

export type Page =
  | (typeof pages)[keyof typeof pages]
  | ReturnType<typeof articlePage>
  | ReturnType<typeof servicePage>;

export function pageMetadata(page: Page): Metadata {
  const { path, title, description } = page;
  const fullTitle = path === '/' ? title : title + ' | ' + name;
  const post = 'post' in page ? page.post : undefined;
  const image =
    path === pages.about.path
      ? { url: portrait, alt: name }
      : { url: meadow, alt: 'Тропа у озера в цветущем лугу' };
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(post
        ? {
            type: 'article' as const,
            publishedTime: post.published,
            authors: [profile],
            section: post.category,
          }
        : { type: 'website' as const }),
      title: fullTitle,
      description,
      url: path,
      locale: 'ru_RU',
      siteName: name,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}
