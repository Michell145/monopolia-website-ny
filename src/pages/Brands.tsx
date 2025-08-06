const Brands = () => {
  const brands = [
    {
      name: "Petal Fresh",
      description: "Live pure, free & simple",
      category: "Natural Beauty",
      image: "/lovable-uploads/eb92cdb8-26d0-47de-a114-bd16e374a3f8.png"
    },
    {
      name: "Lola from Rio", 
      description: "O Rio é sua casa também!",
      category: "Brazilian Haircare",
      image: "/lovable-uploads/0a6cc673-4bdc-49ba-8194-31297ce46cec.png"
    },
    {
      name: "Arganmidas",
      description: "Argan Natural Captivating Series",
      category: "Premium Treatments",
      image: "/lovable-uploads/d67b7b69-3899-45c5-ab3a-c2d9ac1aef52.png"
    },
    {
      name: "Wella Professionals",
      description: "Professional Hair Care Excellence",
      category: "Professional",
      image: "/lovable-uploads/7e21f34c-cba9-40b8-bc7b-de4170fe0523.png"
    },
    {
      name: "Schwarzkopf Professional",
      description: "Premium Hair Solutions", 
      category: "Professional",
      image: "/lovable-uploads/f4fac55b-5500-4d76-8e3b-f7af91cbe593.png"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <h1 className="text-5xl md:text-7xl font-crimson">Our Brands</h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              We are proud to work with a carefully curated selection of international brands. 
              Each partnership reflects our commitment to quality, innovation, and performance 
              within haircare and cosmetics.
            </p>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="japandi-section bg-muted/20">
        <div className="japandi-container">
          <div className="japandi-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {brands.map((brand, index) => (
              <div
                key={brand.name}
                className="group cursor-pointer"
              >
                <div className="japandi-card overflow-hidden h-full">
                  {/* Brand Logo Area */}
                  <div className="h-48 bg-gradient-to-br from-background to-muted/30 flex items-center justify-center p-8">
                    <img 
                      src={brand.image} 
                      alt={`${brand.name} logo`}
                      className="brand-logo max-h-32 max-w-full object-contain"
                    />
                  </div>
                  
                  {/* Brand Info */}
                  <div className="p-8 space-y-3">
                    <div className="space-y-2">
                      <h3 className="text-xl font-inter font-medium text-foreground">
                        {brand.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-light">
                        {brand.description}
                      </p>
                    </div>
                    <span className="inline-block text-xs font-inter font-medium text-primary tracking-wider uppercase">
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
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="text-4xl md:text-5xl font-crimson text-balance">
              Quality <span className="font-semibold">partnerships</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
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