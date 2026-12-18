import { ArrowUpRight } from 'lucide-react';
import { contact } from '@/lib/contact';
export function QuoteSection() {
  return (
    <section className="block-section quotation">
      <div className="wrap">
        <span className="hand">Из личного</span>
        <blockquote>«Я разрешила себе быть разной и вообще много всего себе разрешила»</blockquote>
        <a className="textlink" target="_blank" rel="noopener" href={contact.channel + '/797'}>
          Прочитать запись Ольги <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
