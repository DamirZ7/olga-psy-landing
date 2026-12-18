import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { blogPosts, formatDate } from '@/app/blog/data';
import { services } from '@/app/services/data';
import { questions } from '@/lib/faq';
import { articlePage, pageMetadata, pages, profile, servicePage, site } from '@/lib/metadata';
import { schemaGraph } from '@/lib/schema';
import { referralSource, contactChannel } from '@/lib/referrals';
import { contact } from '@/lib/contact';

const allPages = [
  ...Object.values(pages),
  ...services.map(servicePage),
  ...blogPosts.map(articlePage),
];

test('sitemap contains only canonical pages with distinct titles and descriptions', () => {
  const urls = sitemap().map((item) => item.url);
  expect(new Set(urls).size).toBe(allPages.length);
  const metadata = allPages.map(pageMetadata);
  expect(new Set(metadata.map((m) => m.title)).size).toBe(allPages.length);
  expect(new Set(metadata.map((m) => m.description)).size).toBe(allPages.length);
  for (const m of metadata) {
    const url = new URL(String(m.alternates?.canonical), site);
    expect(url.origin).toBe(site);
    expect(urls).toContain(url.href);
    expect(m.openGraph?.url).toBe(m.alternates?.canonical);
  }
});

test('search crawler has the same public access and exclusions as general crawlers', () => {
  const rules = robots();
  expect(rules.sitemap).toBe(site + '/sitemap.xml');
  for (const userAgent of ['*', 'OAI-SearchBot']) {
    expect(rules.rules).toContainEqual({
      userAgent,
      allow: '/',
      disallow: expect.arrayContaining(['/admin/', '/private/', '/api/']),
    });
  }
});

test('blog and service structured data point to the same profile and related pages exist', () => {
  const person = { '@id': profile + '#person' };
  expect(schemaGraph(pages.about)['@graph']).toContainEqual(
    expect.objectContaining({ '@type': 'ProfilePage', mainEntity: person }),
  );
  for (const post of blogPosts) {
    expect(services.some((s) => s.slug === post.service)).toBe(true);
    expect(post.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(formatDate(post.published)).toContain(post.published.slice(0, 4));
    expect(schemaGraph(articlePage(post))['@graph']).toContainEqual(
      expect.objectContaining({
        mainEntity: expect.objectContaining({
          '@type': 'BlogPosting',
          author: person,
          datePublished: post.published,
        }),
        breadcrumb: expect.objectContaining({
          itemListElement: expect.arrayContaining([
            expect.objectContaining({ position: 2, item: site + '/blog' }),
          ]),
        }),
      }),
    );
  }
  for (const service of services) {
    expect(schemaGraph(servicePage(service))['@graph']).toContainEqual(
      expect.objectContaining({
        mainEntity: expect.objectContaining({ '@type': 'Service', provider: person }),
      }),
    );
  }
});

test('FAQ markup matches the visible questions and answers', () => {
  expect(schemaGraph(pages.faq)['@graph']).toContainEqual(
    expect.objectContaining({
      '@type': 'FAQPage',
      mainEntity: questions.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: { '@type': 'Answer', text: q.answer },
      })),
    }),
  );
});

test('attribute recognized AI visits and contact links using fixed labels only', () => {
  expect(referralSource('?utm_source=ChatGPT.com&other=test', '')).toBe('chatgpt');
  expect(referralSource('', 'https://chat.openai.com/c/123')).toBe('chatgpt');
  expect(referralSource('', 'https://www.perplexity.ai/search?q=test')).toBe('perplexity');
  expect(referralSource('?utm_source=unrecognized', 'https://fakechatgpt.com/')).toBeUndefined();
  expect(referralSource('', 'https://chatgpt.com.example.org')).toBeUndefined();
  expect(contactChannel(contact.channel)).toBeUndefined();
  expect(contactChannel('mailto:someone@example.org')).toBeUndefined();
  expect(contactChannel('mailto:' + contact.email)).toBe('email');
  for (const key of ['max', 'whatsapp', 'telegram'] as const)
    expect(contactChannel(contact[key])).toBe(key);
});
