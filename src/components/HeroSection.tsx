const HeroSection = () => {
  return (
    <section className="japandi-section bg-background">
      <div className="japandi-container">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-balance">
            Your partner within{" "}
            <span className="font-medium">haircare</span> and{" "}
            <span className="font-medium">cosmetic brands</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            One of the top leading Nordic distributors, agencies, and retailers 
            for well-known international brands within haircare and cosmetics.
          </p>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            With more than 20 years of experience in growing selected brands' 
            market shares in the region and globally.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;