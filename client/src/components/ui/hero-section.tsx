import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight" data-testid="text-hero-title">
              We are a Brand-Focused<br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Marketing Agency
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-description">
              We are a specialized marketing agency providing end-to-end crowdfunding campaign support, 
              along with D2C and B2B branding solutions that drive meaningful growth for our clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/work">
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
                  data-testid="button-view-work"
                >
                  View Our Work
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  className="border-border text-foreground hover:bg-muted"
                  data-testid="button-get-started"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="fade-in stagger-2">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Marketing team collaboration in modern office" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
