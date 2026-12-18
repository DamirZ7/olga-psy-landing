import { contact } from './contact';
import { questions } from './faq';
import { type Page, meadow, name, pages, portrait, profile, site } from './metadata';

const personId = profile + '#person';
const websiteId = site + '/#website';
const byOlga = { '@id': personId };

function mainEntity(page: Page, url: string) {
  if ('post' in page) {
    return {
      '@type': 'BlogPosting',
      '@id': url + '#article',
      headline: page.title,
      description: page.description,
      mainEntityOfPage: { '@id': url },
      url,
      inLanguage: 'ru',
      datePublished: page.post.published,
      author: byOlga,
      publisher: byOlga,
      articleSection: page.post.category,
      image: meadow,
    };
  }
  if ('service' in page) {
    return {
      '@type': 'Service',
      '@id': url + '#service',
      name: page.title,
      url,
      description: page.description,
      serviceType: 'Индивидуальная консультация психолога',
      provider: byOlga,
    };
  }
  if (page.path === pages.faq.path) {
    return questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    }));
  }
  if (page.path === pages.about.path) return byOlga;
}

export function schemaGraph(page: Page) {
  const url = new URL(page.path, site).href;
  const parent = 'post' in page ? pages.blog : 'service' in page ? pages.services : undefined;
  const crumbs = [{ title: 'Главная', path: '/' }, ...(parent ? [parent] : []), page];
  const pageType: Record<string, string> = {
    '/about': 'ProfilePage',
    '/blog': 'CollectionPage',
    '/services': 'CollectionPage',
    '/contact': 'ContactPage',
    '/faq': 'FAQPage',
  };
  const breadcrumb =
    page.path === '/'
      ? undefined
      : {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map(({ title, path }, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: title,
            item: new URL(path, site).href,
          })),
        };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name,
        jobTitle: 'Психолог-консультант',
        url: profile,
        image: portrait,
        telephone: contact.phone,
        email: contact.email,
        sameAs: [contact.channel, contact.telegram, contact.max],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site + '/',
        name,
        publisher: byOlga,
        inLanguage: 'ru',
      },
      {
        '@type': pageType[page.path] ?? 'WebPage',
        '@id': url,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': websiteId },
        inLanguage: 'ru',
        breadcrumb,
        mainEntity: mainEntity(page, url),
      },
    ],
  };
}
