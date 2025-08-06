const PresenceSection = () => {
  const countries = [
    { name: "Sweden", flag: "🇸🇪" },
    { name: "Norway", flag: "🇳🇴" },
    { name: "Denmark", flag: "🇩🇰" },
    { name: "Germany", flag: "🇩🇪" },
  ];

  return (
    <section className="japandi-section bg-background">
      <div className="japandi-container">
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-light">Our Presence</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {countries.map((country) => (
              <div
                key={country.name}
                className="group cursor-pointer transition-all duration-300 hover:scale-105"
              >
                <div className="bg-card border border-border rounded-lg p-6 text-center space-y-3 transition-all duration-300 group-hover:shadow-lg group-hover:border-primary/20">
                  <div className="text-4xl">{country.flag}</div>
                  <p className="font-medium text-foreground">{country.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PresenceSection;