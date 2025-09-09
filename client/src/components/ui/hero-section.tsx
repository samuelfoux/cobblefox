import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBackgroundVideo from "@assets/Purple_20250909_142749_0002_1757424505140.mp4";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60 z-0"
        data-testid="video-background"
      >
        <source src={heroBackgroundVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-purple-900/40 z-0" />
      
      {/* Fox Tail Background Element */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-y-1/4 opacity-25">
          <img 
            src="/fox-tail.png" 
            alt="" 
            className="h-[80vh] w-auto object-contain"
          />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            We're Cobblefox,
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed max-w-4xl mx-auto" data-testid="text-hero-description">
            a brand strategy and creative agency that turns audience insight into brand growth.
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
