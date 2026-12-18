'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Poppy } from '@/components/poppy';

const homeLinks = [
  ['#olga', 'Обо мне'],
  ['#topics', 'С чем ко мне'],
  ['#process', 'Как я работаю'],
  ['#blog', 'Канал'],
  ['#faq', 'Вопросы'],
];
const pageLinks = [
  ['/#olga', 'Обо мне'],
  ['/services', 'Консультации'],
  ['/blog', 'Блог'],
  ['/#faq', 'Вопросы'],
];

export function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <header className="site-header" ref={header}>
      <Link className="brand" href={home ? '#top' : '/'} onClick={() => setOpen(false)}>
        <Poppy />
        <span>
          Ольга Жалтырова<small>Психолог-консультант</small>
        </span>
      </Link>
      <button
        type="button"
        className="menu"
        aria-label={open ? 'Закрыть меню' : 'Меню'}
        aria-expanded={open}
        aria-controls="links"
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X size={28} />
        ) : (
          <svg
            width="32"
            height="25"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M2 5h28M2 13h28M12 21h18" />
          </svg>
        )}
      </button>
      <nav className={open ? 'links open' : 'links'} id="links" aria-label="Основное меню">
        {(home ? homeLinks : pageLinks).map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
        <Link href="/contact" className="mobile-contact" onClick={() => setOpen(false)}>
          Контакты и запись
        </Link>
      </nav>
      <a className="btn outline-btn" href="#contact" onClick={() => setOpen(false)}>
        Записаться <ArrowUpRight size={18} />
      </a>
    </header>
  );
}
