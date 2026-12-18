'use client';

import { useEffect } from 'react';
import { recordContact, startReferrals } from '@/lib/referrals';

export function ReferralEvents() {
  useEffect(() => {
    startReferrals();
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest('a[href]');
      if (link) recordContact(link.getAttribute('href')!);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
