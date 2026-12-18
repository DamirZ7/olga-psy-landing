import Link from 'next/link';
import { InnerPage } from '@/components/layout/inner-page';

export const metadata = { title: 'Страница не найдена | Ольга Жалтырова' };

export default function NotFound() {
  return (
    <InnerPage>
      <div className="wrap page-intro">
        <span className="hand">404</span>
        <h1>Страница не найдена</h1>
        <Link className="textlink" href="/">
          Вернуться на главную
        </Link>
      </div>
    </InnerPage>
  );
}
