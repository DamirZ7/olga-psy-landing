import { InnerPage } from '@/components/layout/inner-page';
import { ContactLinks } from '@/components/contact-links';
import { pageMetadata } from '@/lib/metadata';
import { ContactForm } from './contact-form';

const description =
  'Напишите мне в удобном мессенджере или оставьте сообщение на сайте. Обсудим ваш вопрос, формат, стоимость и время встречи.';
export const metadata = pageMetadata('/contact', 'Контакты и запись', description);

export default function ContactPage() {
  return (
    <InnerPage showCta={false}>
      <div className="wrap page-intro">
        <h1>Давайте поговорим</h1>
        <p>{description}</p>
        <div className="contact-actions">
          <ContactLinks />
        </div>
      </div>
      <section className="block-section topics" id="contact">
        <div className="wrap split booking">
          <div className="head">
            <h2>Запись на встречу</h2>
            <p>
              Можно просто написать «Здравствуйте, Ольга, я хочу на консультацию». Я отвечу вам по
              электронной почте.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </InnerPage>
  );
}
