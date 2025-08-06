import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Brands", path: "/brands" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 bg-background/90 backdrop-blur-md border-b border-gradient-to-r from-ocean/20 via-accent/20 to-sunset/20 z-50">
      <div className="japandi-container">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="text-2xl font-crimson font-semibold tracking-wide bg-gradient-to-r from-primary to-ocean bg-clip-text text-transparent">
              MONOPOLIA
            </div>
            <div className="text-xs font-inter text-accent tracking-wider uppercase">
              Quality Brands
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-inter font-medium transition-all duration-300 hover:text-foreground relative",
                  "after:absolute after:bottom-[-8px] after:left-0 after:h-[1px] after:bg-gradient-to-r after:from-ocean after:to-accent after:transition-all after:duration-300",
                  location.pathname === item.path
                    ? "text-foreground after:w-full"
                    : "text-muted-foreground after:w-0 hover:after:w-full"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <details className="group">
              <summary className="list-none cursor-pointer p-2">
                <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
                  <span className="block w-full h-[1px] bg-foreground transition-all group-open:rotate-45 group-open:translate-y-2.5"></span>
                  <span className="block w-full h-[1px] bg-foreground transition-all group-open:opacity-0"></span>
                  <span className="block w-full h-[1px] bg-foreground transition-all group-open:-rotate-45 group-open:-translate-y-2.5"></span>
                </div>
              </summary>
              <div className="absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border/30">
                <div className="flex flex-col space-y-6 p-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "text-lg font-inter font-medium transition-colors hover:text-foreground",
                        location.pathname === item.path
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;