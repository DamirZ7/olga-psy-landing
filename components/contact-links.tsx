import { contact } from '@/lib/contact';
export function ContactLinks() {
  return (
    <div className="action">
      <a
        className="btn"
        href={contact.telegram}
        target="_blank"
        rel="noopener"
        aria-label="Написать Ольге в Telegram"
      >
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.1 11.1 20.7 3.6c1.1-.4 1.6.2 1.4 1.4l-3 14.6c-.2 1.2-.9 1.4-1.9.8l-6-4.4c-.7-.5-.8-.9-.1-1.6l6.2-5.8c.5-.5.2-.8-.4-.4l-8.1 5.2c-.6.4-1.2.5-2 .3l-4.6-1.5c-.8-.3-.8-.8-.1-1.1Z" />
        </svg>
        Telegram
      </a>
      <a
        className="btn"
        href={contact.whatsapp}
        target="_blank"
        rel="noopener"
        aria-label="Написать Ольге в WhatsApp"
      >
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none">
          <path
            d="M3.7 17.1A9.7 9.7 0 1 1 7 20.3L2 22Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            fill="currentColor"
            d="M8.4 6.6c.4 0 .7.1.9.6l1.1 2.6c.2.4 0 .7-.3 1l-.8.9c.7 1.5 2.1 2.7 3.8 3.4l1.1-1.4c.2-.3.5-.4.9-.2l2.4 1.1c.4.2.5.5.4.9-.2 1.6-1.6 2.6-3.3 2.3-3.5-.7-7.3-4.2-8.2-7.5-.4-1.4.5-3.7 2-3.7Z"
          />
        </svg>
        WhatsApp
      </a>
      <a
        className="btn"
        href={contact.max}
        target="_blank"
        rel="noopener"
        aria-label="Написать Ольге в MAX"
      >
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M12 1.5a10.5 10.5 0 1 1-4.7 19.9c-1.6 1-4.7 1.4-5.3.6-.4-.5.3-3.1.1-5.1-.2-1.6-.6-3.3-.6-4.9C1.5 6.2 6.2 1.5 12 1.5Zm0 4.8a5.7 5.7 0 0 0-5.7 5.8c0 1.9.5 4.2 1.4 5.3.6.7 1.6-.4 1.9-.2a5.7 5.7 0 1 0 2.4-10.9Z"
          />
        </svg>
        MAX
      </a>
      <a
        className="btn outline-btn"
        href={'mailto:' + contact.email}
        target="_blank"
        rel="noopener"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        По почте
      </a>
    </div>
  );
}
