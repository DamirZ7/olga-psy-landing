import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ProcessSection } from '@/components/sections/process-section';
import { QuoteSection } from '@/components/sections/quote-section';
import { BlogPreviewSection } from '@/components/sections/blog-preview-section';
import { FaqSection } from '@/components/sections/faq-section';
import { Footer } from '@/components/layout/footer';
import StructuredData from '@/components/structured-data';
import { pages, pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(pages.home);
export default function Home() {
  return (
    <>
      <main>
        <StructuredData page={pages.home} />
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
