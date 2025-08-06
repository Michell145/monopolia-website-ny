const MarketKnowledgeSection = () => {
  return (
    <section className="japandi-section bg-muted/30">
      <div className="japandi-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-light">
              Your local expert in a{" "}
              <span className="font-medium">diverse region</span>
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Nordic and Baltic markets are a complex region with many 
              differences — from languages and currencies to style preferences 
              and population size.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our strength lies in having local experts with deep market 
              knowledge who recognize these differences and tailor each brand's 
              strategy to be both market-specific and culturally relevant.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketKnowledgeSection;