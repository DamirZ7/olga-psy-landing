import { notFound } from 'next/navigation';
import { Reading } from '@/components/reading';
import { articlePage, name, pageMetadata } from '@/lib/metadata';
import { blogPosts, formatDate } from '../data';
import { services } from '@/app/services/data';
import Link from 'next/link';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const post = findPost((await params).slug);
  return pageMetadata(articlePage(post));
}

export default async function BlogPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  const next = blogPosts[(blogPosts.indexOf(post) + 1) % blogPosts.length];
  const service = services.find((entry) => entry.slug === post.service)!;
  return (
    <Reading
      section="blog"
      page={articlePage(post)}
      byline={
        <>
          {post.category} · <time dateTime={post.published}>{formatDate(post.published)}</time> ·{' '}
          <Link rel="author" href="/about">
            {name}
          </Link>
        </>
      }
      entry={post}
      next={next}
    >
      {post.content.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <h2>{post.question}</h2>
      <p>{post.answer}</p>
      {'source' in post && (
        <p>
          Подробнее у ВОЗ — <a href={post.source.url}>{post.source.title}</a>.
        </p>
      )}
      <p>
        Обсудить с психологом — <Link href={'/services/' + service.slug}>{service.title}</Link>.
      </p>
    </Reading>
  );
}
