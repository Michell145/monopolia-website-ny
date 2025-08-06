const WhatWeDoSection = () => {
  return (
    <section className="japandi-section bg-muted/30">
      <div className="japandi-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-light">
              We take your brand to its{" "}
              <span className="font-medium">right destination</span>
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Selected Brands acts as an extension of your brand, where we take 
              full responsibility for the entire brand journey.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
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