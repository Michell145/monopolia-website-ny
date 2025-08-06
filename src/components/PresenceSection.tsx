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
        <div className="text-center space-y-16">
          <h2 className="text-4xl md:text-5xl font-crimson">Our Presence</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {countries.map((country) => (
              <div
                key={country.name}
                className="group cursor-pointer"
              >
                <div className="japandi-card p-8 text-center space-y-4 h-full">
                  <div className="text-5xl md:text-6xl">{country.flag}</div>
                  <p className="font-inter font-medium text-foreground text-lg">{country.name}</p>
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