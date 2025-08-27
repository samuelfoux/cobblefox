import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-white via-red-50 to-purple-50">
      {/* Brand Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-red-500/10"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="fade-in max-w-4xl">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight" data-testid="text-hero-title">
            We are a 
            <span className="bg-gradient-to-r from-purple-600 to-red-500 bg-clip-text text-transparent block sm:inline">
              Brand-Focused
            </span><br />
            Marketing Agency
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl" data-testid="text-hero-description">
            We are a specialised marketing agency providing end-to-end crowdfunding campaign support, 
            along with D2C and B2B branding solutions that drive meaningful growth for our clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services">
              <button 
                className="cobblefox-button flex items-center gap-2 justify-center w-full sm:w-auto"
                data-testid="button-view-services"
              >
                Our Services
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="border-black text-black hover:bg-black hover:text-white w-full sm:w-auto font-semibold"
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
