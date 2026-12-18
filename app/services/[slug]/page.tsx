import { notFound } from 'next/navigation';
import { Reading } from '@/components/reading';
import { pageMetadata, servicePage } from '@/lib/metadata';
import { blogPosts } from '@/app/blog/data';
import Link from 'next/link';
import { services } from '../data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function findService(slug: string) {
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  return pageMetadata(servicePage(service));
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const next = services[(services.indexOf(service) + 1) % services.length];
  const related = blogPosts.find((post) => post.service === service.slug);
  return (
    <Reading section="services" page={servicePage(service)} entry={service} next={next}>
      <p>{service.example}</p>
      <blockquote>{service.question}</blockquote>
      <h2>О чём поговорим на встрече</h2>
      <p>{service.meeting}</p>
      <p>
        {related ? (
          <>
            Статья по теме — <Link href={'/blog/' + related.slug}>{related.title}</Link>.
          </>
        ) : (
          <Link href="/faq">Как подготовиться к первой встрече с психологом?</Link>
        )}
      </p>
    </Reading>
  );
}
