import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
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
        <div className="flex items-center justify-center h-16 relative">
          {/* Left Navigation - closer to logo */}
          <div className="hidden md:flex items-center mr-12">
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
          <div className="flex-shrink-0 flex items-center z-10">
            <Link href="/" data-testid="link-home">
              <img 
                src="/cobblefox-logo.png" 
                alt="Cobblefox" 
                className="h-6 sm:h-8 w-auto filter brightness-110"
              />
            </Link>
          </div>
          
          {/* Right Navigation - closer to logo */}
          <div className="hidden md:flex items-center ml-12">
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
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/contact" data-testid="link-contact">
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Contact
                </Button>
              </Link>
            </div>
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
                    "block px-3 py-2 text-base font-medium transition-all duration-300 relative nav-link",
                    location === item.href
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center gap-2 mt-2">
                <ThemeToggle />
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="flex-1">
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    Contact
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}