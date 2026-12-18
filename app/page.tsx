import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ProcessSection } from '@/components/sections/process-section';
import { QuoteSection } from '@/components/sections/quote-section';
import { BlogPreviewSection } from '@/components/sections/blog-preview-section';
import { FaqSection } from '@/components/sections/faq-section';
import { Footer } from '@/components/layout/footer';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(
  '/',
  'Ольга Жалтырова — психолог-консультант',
  'Индивидуальные консультации о семье, отношениях и переменах. Узнайте, как проходит встреча, и задайте Ольге свой вопрос.',
);
export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        {/* Keep links to previous homepage sections working. */}
        <div id="about">
          <AboutSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="methods">
          <ProcessSection />
        </div>
        <div id="testimonials">
          <QuoteSection />
        </div>
        <div id="blog-preview">
          <BlogPreviewSection />
        </div>
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
