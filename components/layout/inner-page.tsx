import { Header } from './header';
import { Footer } from './footer';
import StructuredData from '@/components/structured-data';
import type { Page } from '@/lib/metadata';

export function InnerPage({
  children,
  showCta = true,
  page,
}: {
  children: React.ReactNode;
  showCta?: boolean;
  page?: Page;
}) {
  return (
    <>
      <div className="wrap">
        <Header />
      </div>
      <main>
        {page && <StructuredData page={page} />}
        {children}
      </main>
      <Footer showCta={showCta} />
    </>
  );
}
