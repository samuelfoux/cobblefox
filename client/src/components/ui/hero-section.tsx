import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-gray-900/95 to-black/90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(138,25,230,0.1),transparent_50%)]"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            Sharp Strategy.<br />
            <span className="bg-gradient-to-r from-white to-secondary bg-clip-text text-transparent">
              Sharper Results.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed max-w-4xl mx-auto" data-testid="text-hero-description">
            Premium brand consultancy and creative direction. We build brands that don't just look exceptional – they perform exceptionally. From crowdfunding campaigns that break records to D2C brands that capture hearts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-2 w-full sm:w-auto"
                data-testid="button-view-services"
              >
                Our Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-black w-full sm:w-auto"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
