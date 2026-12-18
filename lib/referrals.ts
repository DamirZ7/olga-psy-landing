import { contact } from './contact';

const providers = {
  chatgpt: ['chatgpt.com', 'chat.openai.com'],
  perplexity: ['perplexity.ai'],
  gemini: ['gemini.google.com'],
  copilot: ['copilot.microsoft.com'],
  claude: ['claude.ai'],
};

// Only a known provider label is retained. Never send raw query strings or referrers.
export function referralSource(search: string, referrer: string) {
  const tag = new URLSearchParams(search).get('utm_source')?.toLowerCase();
  let host = '';
  try {
    host = new URL(referrer).hostname;
  } catch {
    /* Direct visit or hidden referrer. */
  }
  for (const [label, domains] of Object.entries(providers)) {
    if (
      tag === label ||
      domains.some((domain) => tag === domain || host === domain || host.endsWith('.' + domain))
    )
      return label;
  }
}

const channels = new Map([
  [contact.telegram, 'telegram'],
  [contact.whatsapp, 'whatsapp'],
  [contact.max, 'max'],
  ['mailto:' + contact.email, 'email'],
  ['tel:' + contact.phone, 'phone'],
]);

export function contactChannel(href: string) {
  return channels.get(href);
}

type AnalyticsWindow = Window & {
  gtag?: (command: string, event: string, params: Record<string, string>) => void;
  ym?: (id: string, command: string, event: string, params: Record<string, string>) => void;
};

let source: string | undefined;
let started = false;

function record(event: string, channel?: string) {
  const params: Record<string, string> = {};
  if (source) params.ai_source = source;
  if (channel) params.contact_channel = channel;
  const analytics = window as AnalyticsWindow;
  const id = process.env.NEXT_PUBLIC_YANDEX_METRICA_ID;
  // Analytics failures must never change the outcome of a booking.
  try {
    analytics.gtag?.('event', event, params);
  } catch {}
  try {
    if (id) analytics.ym?.(id, 'reachGoal', event, params);
  } catch {}
}

export function startReferrals() {
  if (started) return;
  started = true;
  source = referralSource(window.location.search, document.referrer);
  if (source) record('ai_referral');
}

export function recordContact(href: string) {
  const channel = contactChannel(href);
  if (channel) record('contact_click', channel);
}

export function recordSubmission() {
  record('contact_sent', 'form');
}
