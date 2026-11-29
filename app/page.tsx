import { FeaturedProductsSection } from '@/components/catalog/FeaturedProductsSection';
import { HeroSection } from '@/components/home/HeroSection';
import { JournalPreviewSection } from '@/components/home/JournalPreviewSection';
import { StoryBanner } from '@/components/home/StoryBanner';
import { ValueStrip } from '@/components/home/ValueStrip';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueStrip />
      <FeaturedProductsSection />
      <StoryBanner />
      <JournalPreviewSection />
    </>
  );
}
