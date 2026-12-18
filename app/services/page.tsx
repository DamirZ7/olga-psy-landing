import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { InnerPage } from '@/components/layout/inner-page';
import { ProcessSection } from '@/components/sections/process-section';
import { services } from './data';
import { pageMetadata } from '@/lib/metadata';

const title = 'С чем можно прийти ко мне';
const description =
  'Не обязательно знать, как назвать то, что с вами происходит. Вот несколько ситуаций, с которых можно начать разговор.';
export const metadata = pageMetadata('/services', 'Консультации психолога', description);

export default function ServicesPage() {
  return (
    <InnerPage>
      <div className="wrap page-intro">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="wrap service-list">
        {services.map((service) => (
          <Link href={'/services/' + service.slug} key={service.slug}>
            <div className={'art ' + service.art} aria-hidden="true" />
            <div>
              <h2>{service.title}</h2>
              <p>{service.excerpt}</p>
            </div>
            <ArrowRight aria-hidden="true" size={26} />
          </Link>
        ))}
      </div>
      <div className="topics">
        <ProcessSection />
      </div>
    </InnerPage>
  );
}
