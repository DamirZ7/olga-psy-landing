import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { InnerPage } from '@/components/layout/inner-page';
import { blogPosts } from './data';
import { pageMetadata } from '@/lib/metadata';
import { contact } from '@/lib/contact';

const description =
  'Здесь собраны статьи об отношениях, тревоге и заботе о себе. Личными историями и наблюдениями я делюсь в Telegram.';
export const metadata = pageMetadata('/blog', 'Блог', description);

export default function BlogPage() {
  return (
    <InnerPage>
      <div className="wrap page-intro">
        <h1>Блог</h1>
        <p>{description}</p>
        <a className="textlink" href={contact.channel} target="_blank" rel="noopener">
          Открыть канал <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="wrap columns articles">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={'/blog/' + post.slug}>
            <div className={'art ' + post.art} aria-hidden="true" />
            <p className="byline">
              {post.category} · {post.date}
            </p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </InnerPage>
  );
}
