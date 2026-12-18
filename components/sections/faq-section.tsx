import { questions } from '@/lib/faq';

export function FaqSection({ expandedList = false }: { expandedList?: boolean }) {
  const items = expandedList ? questions : questions.slice(0, 4);
  return (
    <section className="block-section faq wrap" id="faq">
      <div className="split">
        <div className="head">
          <h2>Ваши вопросы</h2>
        </div>
        <div>
          {items.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
