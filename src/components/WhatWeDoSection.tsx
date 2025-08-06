const WhatWeDoSection = () => {
  return (
    <section className="japandi-section bg-gradient-to-br from-ocean/5 via-background to-lavender/5">
      <div className="japandi-container">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-crimson text-balance leading-tight">
              We take your brand to its{" "}
              <span className="font-semibold bg-gradient-to-r from-primary via-ocean to-sunset bg-clip-text text-transparent">right destination</span>
            </h2>
          </div>
          
          <div className="space-y-8">
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              Selected Brands acts as an extension of your brand, where we take 
              full responsibility for the entire brand journey.
            </p>
            
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              Our expertise and knowledge about the different markets, combined 
              with a strong and passionate team across all functions, allow us 
              to present our brands in the best possible way in each marketplace.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;