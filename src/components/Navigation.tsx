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
    <nav className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="japandi-container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-semibold tracking-wide text-foreground">
              MONOPOLIA
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-foreground",
                  location.pathname === item.path
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <details className="group">
              <summary className="list-none cursor-pointer">
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <span className="block w-full h-0.5 bg-foreground transition-all group-open:rotate-45 group-open:translate-y-1.5"></span>
                  <span className="block w-full h-0.5 bg-foreground transition-all group-open:opacity-0"></span>
                  <span className="block w-full h-0.5 bg-foreground transition-all group-open:-rotate-45 group-open:-translate-y-1.5"></span>
                </div>
              </summary>
              <div className="absolute top-16 left-0 right-0 bg-background border-b border-border">
                <div className="flex flex-col space-y-4 p-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-foreground",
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