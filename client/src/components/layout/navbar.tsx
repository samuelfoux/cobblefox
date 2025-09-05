import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const leftNavigation = [
    { name: "Services", href: "/services" },
  ];
  
  const rightNavigation = [
    { name: "Our Work", href: "/work" },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {leftNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name.toLowerCase()}`}
                data-active={location === item.href}
                className={cn(
                  "text-sm font-medium transition-all duration-300 px-3 py-2 relative nav-link",
                  location === item.href
                    ? "text-white"
                    : "text-white/90 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
          
          {/* Center Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" data-testid="link-home">
              <img 
                src="/cobblefox-logo.png" 
                alt="Cobblefox" 
                className="h-6 sm:h-8 w-auto filter brightness-110"
              />
            </Link>
          </div>
          
          {/* Right Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {rightNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name.toLowerCase()}`}
                data-active={location === item.href}
                className={cn(
                  "text-sm font-medium transition-all duration-300 px-3 py-2 relative nav-link",
                  location === item.href
                    ? "text-white"
                    : "text-white/90 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact" data-testid="link-contact">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Contact
              </Button>
            </Link>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
              {[...leftNavigation, ...rightNavigation].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2 text-base font-medium transition-all duration-300 relative nav-link",
                    location === item.href
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Contact
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
