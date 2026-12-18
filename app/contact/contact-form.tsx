'use client';
import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { recordSubmission } from '@/lib/referrals';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const sending = status === 'sending';
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      form.reset();
      setStatus('success');
      recordSubmission();
    } catch {
      setStatus('error');
    }
  }
  return (
    <form
      className="ym-hide-content"
      method="post"
      action="/api/contact"
      onSubmit={submit}
      onInput={() => {
        if (!sending) setStatus('idle');
      }}
      aria-label="Написать Ольге"
    >
      <fieldset disabled={sending}>
        <label>
          Имя
          <input
            className="ym-disable-keys"
            name="name"
            id="name"
            required
            autoComplete="name"
            placeholder="Как к вам обращаться?"
          />
        </label>
        <label>
          Электронная почта
          <input
            className="ym-disable-keys"
            name="email"
            id="email"
            required
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
          />
        </label>
        <label>
          Телефон (необязательно)
          <input
            className="ym-disable-keys"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
          />
        </label>
        <label>
          Сообщение
          <textarea
            className="ym-disable-keys"
            id="message"
            name="message"
            rows={4}
            required
            placeholder="О чём хотите поговорить?"
          />
        </label>
        <button type="submit" className="btn">
          {sending ? 'Отправляю…' : 'Отправить сообщение'} <Send size={18} />
        </button>
      </fieldset>
      <p role="status" aria-live="polite">
        {status === 'success' &&
          'Спасибо! Сообщение отправлено. Я свяжусь с вами по электронной почте.'}
        {status === 'error' &&
          'Не удалось отправить сообщение. Попробуйте ещё раз или напишите мне в мессенджере.'}
      </p>
    </form>
  );
}
