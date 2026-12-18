import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { InnerPage } from '@/components/layout/inner-page';
import { FaqSection } from '@/components/sections/faq-section';
import { pages, pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(pages.faq);

export default function FaqPage() {
  return (
    <InnerPage page={pages.faq}>
      <div className="wrap page-intro">
        <h1>Первая встреча с психологом</h1>
        <p>
          Чтобы начать разговор, достаточно вспомнить один недавний случай, который вас задел. Если
          пока сложно подобрать слова, мы разберёмся вместе.
        </p>
        <Link className="textlink" href="/terms">
          Условия записи <ArrowRight size={20} />
        </Link>
      </div>
      <FaqSection expandedList />
    </InnerPage>
  );
}
