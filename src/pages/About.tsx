const About = () => {
  const stats = [
    { value: "$50,000", label: "In Revenue" },
    { value: "22", label: "Offices" },
    { value: "5", label: "Countries" },
    { value: "32.5m", label: "Population" },
    { value: "59,000 sqm", label: "Warehouse" },
    { value: "8", label: "Conference" },
    { value: "2", label: "Warehouses" },
    { value: "€17m", label: "Logistics" },
    { value: "8", label: "New Stores" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-light text-balance">
              <span className="font-medium">30 years</span> of experience
            </h1>
            
            <div className="space-y-6 text-lg text-muted-foreground max-w-3xl mx-auto">
              <p className="leading-relaxed">
                Since 1993, our Nordic and Baltic regional set-up and our in-depth 
                market knowledge of all these markets and segments has been key to 
                our success.
              </p>
              
              <p className="leading-relaxed">
                Founded in Gothenburg with one brand and has until today grown to an 
                extensive portfolio of strong international brands.
              </p>
              
              <p className="leading-relaxed">
                Head office is still located in the heart of Gothenburg and in addition we 
                have showrooms and offices in Copenhagen, Oslo, Helsinki and Tallinn 
                with around 30 employees working across different functions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Section */}
      <section className="japandi-section bg-muted/30">
        <div className="japandi-container">
          <div className="text-center space-y-16">
            <h2 className="text-3xl md:text-5xl font-light text-balance max-w-4xl mx-auto">
              Careful segmentation strategy has resulted in a growth 
              from <span className="font-medium">1 to 1100 retail partners</span> in 30 years
            </h2>
          </div>
        </div>
      </section>

      {/* Vision & Performance Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
                  Our Vision
                </span>
                <h2 className="text-3xl md:text-4xl font-light mt-2">
                  Performance
                </h2>
              </div>
              
              <div className="space-y-6 text-muted-foreground">
                <p className="leading-relaxed">
                  Our key vision has always been to boost the performance of the brands 
                  in our markets.
                </p>
                
                <p className="leading-relaxed">
                  Technology and a flexible business model deliver results. By constantly 
                  developing our business, we can become an even better partner for 
                  brands and our retailers and accelerate their growth.
                </p>
                
                <p className="font-medium text-foreground">
                  We always strive to improve our performance.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-ocean/5 via-background to-accent/5 rounded-lg p-2 shadow-lg">
              <img 
                src="/lovable-uploads/26468abc-16b4-4e19-9b1b-1aa8f4e09894.png" 
                alt="Our modern distribution warehouse facility"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Figures */}
      <section className="japandi-section bg-muted/30">
        <div className="japandi-container">
          <div className="text-center space-y-12">
            <h2 className="text-3xl md:text-4xl font-light">Key Figures</h2>
            
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="text-2xl md:text-3xl font-light text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="grid md:grid-cols-2 gap-16 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-muted rounded-full mx-auto"></div>
              <h3 className="text-xl font-medium">Anders Börve</h3>
              <p className="text-sm text-muted-foreground">
                anders.borve@selectedbrands.com
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-32 h-32 bg-muted rounded-full mx-auto"></div>
              <h3 className="text-xl font-medium">Henrik Hobik</h3>
              <p className="text-sm text-muted-foreground">
                Executive Chairman
              </p>
              <p className="text-sm text-muted-foreground">
                henrik.hobik@selectedbrands.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;