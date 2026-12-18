import { schemaGraph } from '@/lib/schema';
import type { Page } from '@/lib/metadata';

export default function StructuredData({ page }: { page: Page }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaGraph(page)).replace(/</g, '\\u003c'),
      }}
    />
  );
}
