import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedButton } from "@/components/ui/animated-button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const leftNavigation = [
    { name: "Services", href: "/services" },
  ];
  
  const rightNavigation: { name: string; href: string }[] = [];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-20 relative">
          {/* Left Navigation - positioned near center */}
          <div className="hidden md:flex items-center absolute left-1/2 top-1/2 transform -translate-x-full -translate-y-1/2" style={{ marginLeft: '-200px' }}>
            {leftNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name.toLowerCase()}`}
                data-active={location === item.href}
              >
                <AnimatedButton
                  variant="ghost"
                  className={cn(
                    "text-base font-medium transition-all duration-300 px-4 py-2 relative nav-link",
                    location === item.href
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {item.name}
                </AnimatedButton>
              </Link>
            ))}
          </div>
          
          {/* Center Logo - Absolutely positioned to be dead center */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <Link href="/" data-testid="link-home">
              <img 
                src="/cobblefox-logo.png" 
                alt="Cobblefox" 
                className="h-8 sm:h-10 w-auto filter brightness-110"
              />
            </Link>
          </div>
          
          {/* Right Navigation - positioned near center */}
          <div className="hidden md:flex items-center absolute left-1/2 top-1/2 transform -translate-y-1/2" style={{ marginLeft: '200px' }}>
            {rightNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name.toLowerCase()}`}
                data-active={location === item.href}
                className={cn(
                  "text-sm font-medium transition-all duration-300 px-3 py-2 relative nav-link mr-6",
                  location === item.href
                    ? "text-white"
                    : "text-white/90 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact" data-testid="link-contact">
              <AnimatedButton className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6 py-2 text-base font-medium">
                Contact
              </AnimatedButton>
            </Link>
          </div>
          
          {/* Mobile menu button positioned on the right */}
          <div className="md:hidden absolute right-0">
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
                    "block px-3 py-2 text-lg font-medium transition-all duration-300 relative nav-link",
                    location === item.href
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <AnimatedButton className="w-full mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 py-3 text-base font-medium">
                  Contact
                </AnimatedButton>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}