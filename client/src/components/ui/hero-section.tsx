import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useScrollAnimation, scrollVariants, staggerContainer, slideInLeft, slideInRight } from "@/hooks/use-scroll-animation";

export default function HeroSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 overflow-hidden">
      {/* Fox Tail Background Element */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-y-1/3 opacity-25">
          <img 
            src="/fox-tail.png" 
            alt="" 
            className="h-[60vh] w-auto object-contain"
          />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" 
            data-testid="text-hero-title"
            variants={scrollVariants}
          >
            We're Cobblefox,
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed max-w-4xl mx-auto" 
            data-testid="text-hero-description"
            variants={scrollVariants}
          >
            a brand strategy and creative agency that turns audience insight into brand growth.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={scrollVariants}
          >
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
