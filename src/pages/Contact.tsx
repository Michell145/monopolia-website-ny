import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "Thank you for your inquiry. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const locations = [
    {
      region: "Sweden/HQ",
      address: "Östra Hamngatan 52",
      city: "411 09 Gothenburg",
      phone: "+46 31 743 28 00"
    },
    {
      region: "Sweden/Showroom", 
      address: "Rosenbergsvägen 2",
      city: "131 40 Nacka",
      phone: "+46 704 14 28 01"
    },
    {
      region: "Norway",
      address: "Maridalsveien 85-87, Bygg 7",
      city: "0461 Oslo",
      phone: "+47 40 610 610"
    },
    {
      region: "Denmark",
      address: "CIFF Showrooms, B2.109 - B2.111",
      city: "Center Boulevard 5\n2300 København S",
      phone: "+45 4284 4509"
    },
    {
      region: "Finland",
      address: "Pohjoisranta 20 B,",
      city: "00170 Helsinki",
      phone: "+358 9 6824 2626"
    },
    {
      region: "Baltics",
      address: "Rannamõisa 4F",
      city: "13516 Tallinn",
      phone: "+37 253 46 46 48"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-light">Get in Touch</h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're interested in partnering with us or just have a question, 
              we're here to help. Reach out to the right department below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Categories */}
      <section className="japandi-section bg-muted/30">
        <div className="japandi-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light text-center mb-12">Enquiries</h2>
            
            <div className="grid md:grid-cols-5 gap-8">
              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">General</h3>
                <a 
                  href="mailto:info@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  info@monopolia.se
                </a>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">Prospect</h3>
                <a 
                  href="mailto:prospects@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  prospects@monopolia.se
                </a>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">Sales</h3>
                <a 
                  href="mailto:sales@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  sales@monopolia.se
                </a>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">E-commerce</h3>
                <a 
                  href="mailto:e-com@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  e-com@monopolia.se
                </a>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">Customer Service</h3>
                <a 
                  href="mailto:mailbox@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  mailbox@monopolia.se
                </a>
              </div>
            </div>

            {/* Additional Contact Categories */}
            <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-2xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">Marketing</h3>
                <a 
                  href="mailto:marketing@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  marketing@monopolia.se
                </a>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center space-y-4 transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <h3 className="text-xl font-medium">Finance</h3>
                <a 
                  href="mailto:finance@monopolia.se" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  finance@monopolia.se
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="japandi-section bg-background">
        <div className="japandi-container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-2xl font-light mb-6 text-center">Send us a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
                
                <div>
                  <Textarea
                    placeholder="Your message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>
                
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="japandi-section bg-muted/30">
        <div className="japandi-container">
          <div className="text-center space-y-12">
            <h2 className="text-3xl md:text-4xl font-light">Find Us</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {locations.map((location) => (
                <div 
                  key={location.region}
                  className="bg-card border border-border rounded-lg p-6 space-y-3 transition-all duration-300 hover:shadow-lg hover:border-primary/20"
                >
                  <h3 className="font-medium text-foreground">{location.region}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{location.address}</p>
                    <p>{location.city}</p>
                    <p className="font-medium">{location.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;