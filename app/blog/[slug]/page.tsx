import { notFound } from 'next/navigation';
import { Reading } from '@/components/reading';
import { pageMetadata } from '@/lib/metadata';
import { blogPosts } from '../data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const post = findPost((await params).slug);
  return pageMetadata('/blog/' + post.slug, post.title, post.excerpt);
}

export default async function BlogPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  const next = blogPosts[(blogPosts.indexOf(post) + 1) % blogPosts.length];
  return (
    <Reading section="blog" byline={post.category + ' · ' + post.date} entry={post} next={next}>
      {post.content.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </Reading>
  );
}
