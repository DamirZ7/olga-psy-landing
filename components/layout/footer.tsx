import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { Poppy } from '@/components/poppy';
import { contact } from '@/lib/contact';
import { ModeToggle } from '@/components/mode-toggle';
import { CtaSection } from '@/components/sections/cta-section';

export function Footer({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="site-footer" id="cta">
      <div className="wrap">
        <div className="footer-content">
          {showCta && <CtaSection />}
          <div className="footer-details">
            <Link className="brand" href="/">
              <Poppy />
              Ольга Жалтырова
            </Link>
            <ModeToggle />
            <a href="#top" className="back-to-top" aria-label="Наверх" title="Наверх">
              <ArrowUp size={20} aria-hidden="true" />
            </a>
            <div className="footer-contacts">
              <a href={'tel:' + contact.phone}>+7 999 326-15-63</a>
              <a href={'mailto:' + contact.email}>{contact.email}</a>
            </div>
            <nav aria-label="Разделы сайта">
              <Link href="/">Главная</Link>
              <Link href="/services">Консультации</Link>
              <Link href="/blog">Блог</Link>
              <Link href="/contact">Контакты и запись</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
