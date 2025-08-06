const HeroSection = () => {
  return (
    <section className="japandi-section colorful-gradient relative min-h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm"></div>
      <div className="japandi-container relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-crimson text-balance leading-[0.9]">
              Your partner within{" "}
              <span className="font-semibold bg-gradient-to-r from-ocean to-accent bg-clip-text text-transparent">haircare</span> and{" "}
              <span className="font-semibold bg-gradient-to-r from-accent to-sunset bg-clip-text text-transparent">cosmetic brands</span>
            </h1>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
                One of the top leading Nordic distributors, agencies, and retailers 
                for well-known international brands within haircare and cosmetics.
              </p>
              
              <p className="text-lg md:text-xl text-muted-foreground font-light">
                With more than 20 years of experience in growing selected brands' 
                market shares in the region and globally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;