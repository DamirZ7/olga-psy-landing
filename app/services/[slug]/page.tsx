import { notFound } from 'next/navigation';
import { Reading } from '@/components/reading';
import { pageMetadata } from '@/lib/metadata';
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
  return pageMetadata('/services/' + service.slug, service.title, service.excerpt);
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  const next = services[(services.indexOf(service) + 1) % services.length];
  return (
    <Reading section="services" entry={service} next={next}>
      <p>{service.example}</p>
      <blockquote>{service.question}</blockquote>
      <h2>О чём поговорим на встрече</h2>
      <p>{service.meeting}</p>
    </Reading>
  );
}
