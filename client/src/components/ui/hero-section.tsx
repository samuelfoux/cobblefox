import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35ed1a9a7bd8&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          {/* Fallback for older browsers */}
          <div className="w-full h-full bg-gradient-to-br from-black via-gray-900 to-black"></div>
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="fade-in">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            We are a Brand-Focused<br />
            <span className="bg-gradient-to-r from-white to-secondary bg-clip-text text-transparent">
              Marketing Agency
            </span>
          </h1>
          <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-4xl mx-auto" data-testid="text-hero-description">
            We are a specialised marketing agency providing end-to-end crowdfunding campaign support, 
            along with D2C and B2B branding solutions that drive meaningful growth for our clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-2"
                data-testid="button-view-services"
              >
                Our Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-black"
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
