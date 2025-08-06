const Brands = () => {
  const brands = [
    {
      name: "Petal Fresh",
      description: "Live pure, free & simple",
      category: "Natural Beauty"
    },
    {
      name: "Lola from Rio", 
      description: "FROM RIO",
      category: "Brazilian Haircare"
    },
    {
      name: "Arganmidas",
      description: "Argan Natural Captivating Series",
      category: "Premium Treatments"
    },
    {
      name: "Wella Professionals",
      description: "Professional Hair Care",
      category: "Professional"
    },
    {
      name: "Schwarzkopf Professional",
      description: "Premium Hair Solutions", 
      category: "Professional"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-light">Our Brands</h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We are proud to work with a carefully curated selection of international brands. 
              Each partnership reflects our commitment to quality, innovation, and performance 
              within haircare and cosmetics.
            </p>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="japandi-section bg-muted/30">
        <div className="japandi-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {brands.map((brand, index) => (
              <div
                key={brand.name}
                className="group cursor-pointer transition-all duration-500 hover:scale-105"
              >
                <div className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-500 group-hover:shadow-xl group-hover:border-primary/20">
                  {/* Brand Logo Area */}
                  <div className="h-48 bg-gradient-to-br from-background to-muted/50 flex items-center justify-center p-8">
                    <div className="text-center space-y-2">
                      <h3 className="text-xl font-medium text-foreground">
                        {brand.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {brand.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Brand Info */}
                  <div className="p-6 border-t border-border/50">
                    <span className="text-xs font-medium text-muted-foreground tracking-wider uppercase">
                      {brand.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Brand Information */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-light">
              Quality <span className="font-medium">partnerships</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Each brand in our portfolio has been carefully selected for their 
              commitment to quality, innovation, and market leadership. We work 
              closely with our partners to ensure their success in the Nordic 
              and Baltic markets.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Brands;