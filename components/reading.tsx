import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { InnerPage } from '@/components/layout/inner-page';

type Entry = { slug: string; title: string; excerpt: string; art: string };
type ReadingProps = {
  section: 'blog' | 'services';
  entry: Entry;
  next: Entry;
  children: React.ReactNode;
  byline?: string;
};

export function Reading({ section, entry, next, children, byline }: ReadingProps) {
  const blog = section === 'blog';
  return (
    <InnerPage>
      <article className="wrap reading">
        <Link className="back" href={'/' + section}>
          <ArrowLeft size={19} />
          {blog ? 'Все статьи' : 'Все темы консультаций'}
        </Link>
        <div className="reading-lead">
          <div>
            {byline && <p className="byline">{byline}</p>}
            <h1>{entry.title}</h1>
            <p>{entry.excerpt}</p>
          </div>
          <div aria-hidden="true" className={'art ' + entry.art} />
        </div>
        <div className="prose">
          {children}
          <Link className="next-entry" href={'/' + section + '/' + next.slug}>
            <span>{blog ? 'Следующая статья' : 'Другая тема'}</span>
            <strong>
              {next.title} <ArrowRight size={22} />
            </strong>
          </Link>
        </div>
      </article>
    </InnerPage>
  );
}
