import { Header } from './header';
import { Footer } from './footer';

export function InnerPage({
  children,
  showCta = true,
}: {
  children: React.ReactNode;
  showCta?: boolean;
}) {
  return (
    <>
      <div className="wrap">
        <Header />
      </div>
      <main>{children}</main>
      <Footer showCta={showCta} />
    </>
  );
}
