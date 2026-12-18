import Link from 'next/link';
import { InnerPage } from '@/components/layout/inner-page';
import { pages, pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(pages.terms);

export default function TermsPage() {
  return (
    <InnerPage page={pages.terms}>
      <article className="wrap page-intro prose">
        <h1>Условия записи</h1>
        <h2>Как договориться о встрече?</h2>
        <p>
          Напишите Ольге Жалтыровой в Telegram, WhatsApp, MAX или по электронной почте. Можно также{' '}
          <Link href="/contact#contact">оставить сообщение через сайт</Link>. Укажите удобные для
          вас дни и время. Подробно описывать личную ситуацию при записи необязательно.
        </p>
        <h2>Сколько стоит консультация?</h2>
        <p>
          Стоимость и продолжительность зависят от формата. Ольга обсудит их с вами до записи. Дату
          и время встречи вы согласуете в переписке.
        </p>
        <p>
          Если вы пока выбираете, с чего начать, посмотрите{' '}
          <Link href="/services">темы консультаций</Link> и{' '}
          <Link href="/faq">ответы на вопросы о первой встрече</Link>.
        </p>
      </article>
    </InnerPage>
  );
}
