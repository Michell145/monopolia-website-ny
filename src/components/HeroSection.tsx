const HeroSection = () => {
  return (
    <section className="japandi-section bg-background min-h-[80vh] flex items-center">
      <div className="japandi-container">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-crimson text-balance leading-[0.9]">
              Your partner within{" "}
              <span className="font-semibold text-primary">haircare</span> and{" "}
              <span className="font-semibold text-primary">cosmetic brands</span>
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