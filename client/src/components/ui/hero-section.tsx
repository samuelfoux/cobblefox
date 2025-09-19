import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/ui/animated-text";
import heroBackgroundVideo from "@assets/Purple_20250909_142749_0002_1757424505140.mp4";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{backgroundColor: '#8a00ff'}}>
      
      {/* Fox Tail Background Element */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-y-1/4 opacity-40">
          <img 
            src="/fox-tail.png" 
            alt="" 
            className="h-[80vh] w-auto object-contain"
          />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-8xl xl:text-9xl font-bold text-white mb-8 leading-tight" data-testid="text-hero-title">
            We're Cobblefox,
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-white/90 mb-12 leading-relaxed max-w-5xl mx-auto" data-testid="text-hero-description">
            a brand strategy and creative agency that turns audience insight into brand growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link href="/services">
              <Button 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full sm:w-auto px-8 py-4 text-lg flex items-center gap-2"
                data-testid="button-view-services"
              >
                Our Services
                <span className="hidden sm:block">
                  <AnimatedText>→</AnimatedText>
                </span>
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-black w-full sm:w-auto px-8 py-4 text-lg flex items-center gap-2"
                data-testid="button-get-started"
              >
                Get Started
                <span className="hidden sm:block">
                  <AnimatedText>→</AnimatedText>
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
