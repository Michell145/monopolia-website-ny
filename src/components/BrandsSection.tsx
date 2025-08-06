const BrandsSection = () => {
  const brands = [
    { 
      name: "Petal Fresh", 
      description: "Live pure, free & simple",
      image: "/lovable-uploads/eb92cdb8-26d0-47de-a114-bd16e374a3f8.png"
    },
    { 
      name: "Lola from Rio", 
      description: "Brazilian haircare innovation",
      image: "/lovable-uploads/0a6cc673-4bdc-49ba-8194-31297ce46cec.png"
    },
    { 
      name: "Arganmidas", 
      description: "Argan Natural Captivating Series",
      image: "/lovable-uploads/d67b7b69-3899-45c5-ab3a-c2d9ac1aef52.png"
    },
    { 
      name: "Wella Professionals", 
      description: "Professional haircare excellence",
      image: "/lovable-uploads/7e21f34c-cba9-40b8-bc7b-de4170fe0523.png"
    },
    { 
      name: "Schwarzkopf Professional", 
      description: "Premium hair solutions",
      image: "/lovable-uploads/f4fac55b-5500-4d76-8e3b-f7af91cbe593.png"
    },
  ];

  return (
    <section className="japandi-section bg-gradient-to-r from-sunset/5 via-background to-ocean/5">
      <div className="japandi-container">
        <div className="text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-crimson text-balance">
              Trusted by <span className="font-semibold bg-gradient-to-r from-sunset via-accent to-lavender bg-clip-text text-transparent">exceptional brands</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Carefully curated partnerships with international leaders in beauty and haircare
            </p>
          </div>
          
          <div className="japandi-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="group cursor-pointer"
              >
                <div className="japandi-card p-8 text-center space-y-6 h-full hover:bg-gradient-to-br hover:from-ocean/5 hover:to-accent/5 transition-all duration-500">
                  <div className="h-24 flex items-center justify-center">
                    <img 
                      src={brand.image} 
                      alt={`${brand.name} logo`}
                      className="brand-logo max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-inter font-medium text-foreground">
                      {brand.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {brand.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;