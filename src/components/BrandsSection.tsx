const BrandsSection = () => {
  const brands = [
    { name: "Petal Fresh", description: "Natural beauty products" },
    { name: "Lola from Rio", description: "Brazilian haircare" },
    { name: "Arganmidas", description: "Argan-based treatments" },
    { name: "Wella", description: "Professional haircare" },
    { name: "Schwarzkopf", description: "Premium hair products" },
  ];

  return (
    <section className="japandi-section bg-background">
      <div className="japandi-container">
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-light">
            Trusted by <span className="font-medium">Top Brands</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="group cursor-pointer transition-all duration-300"
              >
                <div className="bg-card border border-border rounded-lg p-6 h-32 flex items-center justify-center transition-all duration-300 group-hover:shadow-lg group-hover:border-primary/20 group-hover:scale-105">
                  <div className="text-center">
                    <p className="font-medium text-foreground text-sm">
                      {brand.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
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