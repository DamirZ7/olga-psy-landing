import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { InnerPage } from '@/components/layout/inner-page';
import { Portrait } from '@/components/sections/about-section';
import { contact } from '@/lib/contact';
import { pages, pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <InnerPage page={pages.about}>
      <div className="wrap page-intro split about">
        <Portrait />
        <div>
          <span className="hand">Психолог-консультант</span>
          <h1>Ольга Жалтырова</h1>
          <p>
            Я провожу индивидуальные консультации. Мы говорим о том, что происходит в семье, как
            пережить перемены и где среди забот о других найти время для себя.
          </p>
          <p>
            В канале{' '}
            <a className="inline-link" href={contact.channel}>
              «Разреши себе быть счастливым»
            </a>{' '}
            я пишу о том, что замечаю в повседневной жизни. Одна из тем, к которым я возвращаюсь, —
            почему бывает так трудно назвать собственные желания.
          </p>
          <Link href="/services" className="textlink">
            С чем можно обратиться <ArrowRight size={20} />
          </Link>
        </div>
      </div>
      <section className="topics block-section profile-approach">
        <div className="wrap split">
          <div className="head">
            <h2>Что такое полимодальный подход?</h2>
          </div>
          <div className="about">
            <p>
              В своей работе я сочетаю разные методы. Вместе с вами выбираю, как подойти к вопросу,
              который вас волнует.
            </p>
            <p>
              Например, если дома повторяется один и тот же спор, мы можем вспомнить конкретный
              разговор. На каких словах вы перестали слышать друг друга? О чём хотелось попросить?
              Если вам подходит такой способ работы, я могу предложить расстановочные техники, чтобы
              посмотреть на ситуацию глазами других членов семьи.
            </p>
            <Link href="/services#process" className="textlink">
              Как проходит встреча <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
