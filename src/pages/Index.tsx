import HeroSection from "@/components/HeroSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import PresenceSection from "@/components/PresenceSection";
import MarketKnowledgeSection from "@/components/MarketKnowledgeSection";
import BrandsSection from "@/components/BrandsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <WhatWeDoSection />
      <PresenceSection />
      <MarketKnowledgeSection />
      <BrandsSection />
    </div>
  );
};

export default Index;
