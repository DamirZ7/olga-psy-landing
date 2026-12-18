import { Header } from '@/components/layout/header';
import { CalendarDays } from 'lucide-react';
import { preload } from 'react-dom';
export function HeroSection() {
  preload('/images/meadow.webp', { as: 'image', fetchPriority: 'high' });
  return (
    <section className="hero">
      <div className="wrap">
        <Header home />
        <div className="intro">
          <h1>
            А чего хочется
            <br />
            именно вам?
          </h1>
          <p>
            Вместе разберёмся, как заботиться о близких,
            <br /> слышать свои желания и находить время для себя.
          </p>
          <div className="action">
            <a className="btn" href="#contact">
              <CalendarDays size={21} strokeWidth={1.65} />
              <span>
                Записаться<span className="long"> на встречу</span>
              </span>
            </a>
            <span className="note">
              <svg
                aria-hidden="true"
                viewBox="0 0 68 38"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M64 6Q38 34 5 12M17 9 4 12q3 7 10 13" />
              </svg>
              можно начать
              <br />с вопроса
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
