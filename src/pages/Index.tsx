import { Hero } from '@/components/home/Hero';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { FeaturedCollection } from '@/components/home/FeaturedCollection';
import { CraftPreview } from '@/components/home/CraftPreview';
import { PrecisionStats } from '@/components/home/PrecisionStats';
import { HeritagePreview } from '@/components/home/HeritagePreview';

const Index = () => {
  return (
    <>
      <Hero />
      <PhilosophySection />
      <FeaturedCollection />
      <CraftPreview />
      <PrecisionStats />
      <HeritagePreview />
    </>
  );
};

export default Index;
