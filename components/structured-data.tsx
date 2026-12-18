import { contact } from '@/lib/contact';
import { site } from '@/lib/metadata';

export default function StructuredData() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ольга Жалтырова',
    jobTitle: 'Психолог-консультант',
    url: site,
    image: site + '/images/logo_3.jpg',
    telephone: contact.phone,
    email: contact.email,
    sameAs: [contact.channel, contact.telegram, contact.max],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  );
}
