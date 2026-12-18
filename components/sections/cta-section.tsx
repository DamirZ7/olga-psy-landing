import { ContactLinks } from '@/components/contact-links';
export function CtaSection() {
  return (
    <section className="closing" id="contact">
      <h2>Давайте поговорим</h2>
      <p>
        Можно просто написать «Здравствуйте, Ольга, я хочу на консультацию». Обсудим формат,
        стоимость и выберем время.
      </p>
      <ContactLinks />
    </section>
  );
}
