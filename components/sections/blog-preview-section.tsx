import { ArrowUpRight } from 'lucide-react';
import { contact } from '@/lib/contact';
export function BlogPreviewSection() {
  return (
    <section className="block-section journal wrap" id="blog">
      <div className="split">
        <h2>Пишу в Telegram</h2>
        <a className="textlink" href={contact.channel} target="_blank" rel="noopener">
          Открыть канал <ArrowUpRight size={18} />
        </a>
      </div>
      <p>
        В канале «Разреши себе быть счастливым» делюсь историями из жизни и вопросами, над которыми
        сама продолжаю думать.
      </p>
      <div className="columns">
        <a href={contact.channel + '/790'} target="_blank" rel="noopener">
          <span className="art sail"></span>
          <h3>Почему мы откладываем счастье на потом?</h3>
        </a>
        <a href={contact.channel + '/788'} target="_blank" rel="noopener">
          <span className="art tea"></span>
          <h3>Кого вы первым назовёте, если спросить о самом важном человеке?</h3>
        </a>
        <a href={contact.channel + '/786'} target="_blank" rel="noopener">
          <span className="art cypress"></span>
          <h3>Как меняются отношения, когда меняемся мы сами</h3>
        </a>
      </div>
    </section>
  );
}
