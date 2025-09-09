import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import backgroundVideo from "@assets/Purple_20250909_142024_0001_1757424050674.mp4";
import bulletPoint from "@assets/Cobblefox Charity Portfolio_20250909_140828_0000_1757423361051.png";

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  const services = [
    {
      title: "D2C Branding",
      description: "Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.",
      features: [
        "Brand Identity Development", 
        "Visual Design Systems",
        "Digital Asset Creation",
        "E-commerce Optimisation"
      ]
    },
    {
      title: "B2B Branding",
      description: "Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.",
      features: [
        "Corporate Identity Systems",
        "Marketing Collateral Design", 
        "LinkedIn Content Strategy",
        "Thought Leadership Campaigns"
      ]
    },
    {
      title: "Crowdfunding Campaigns",
      description: "End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects.",
      features: [
        "Campaign Strategy",
        "Video Production & Storytelling",
        "Social Media Activation",
        "Donor Database Management"
      ]
    }
  ];

  return (
    <div>
      {/* Services Section - with background video */}
      <div className="relative overflow-hidden" style={{ minHeight: '100vh', backgroundColor: '#1a1a1a' }}>
        {/* Background video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          preload="auto"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
            zIndex: 0,
            filter: 'brightness(1.5) contrast(1.1)',
            transform: 'scale(1.02)'
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Content overlay */}
        <div className="relative z-10 pb-20">
          {/* Services Section Header */}
          <section className="pt-48 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-left mb-8 fade-in">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-10" data-testid="text-services-title">Our Services</h2>
                <p className="text-xl text-white/70 max-w-3xl" data-testid="text-services-description">We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <section className={`service-section bg-transparent mb-6 ${
        expandedService === 0 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(0)} data-testid="button-service-1">
          <span className="text-2xl font-bold text-white/40 mr-6">01</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">Brand Champions</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 0 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <p className="text-white/90 mb-4 text-[20px] text-left" data-testid="text-d2c-branding-description">Brand development that creates authentic connections. From building lasting identity to developing performance strategy that raise brand equity and make your brand unforgettable.</p>
        </div>
      </section>
          </div>

          {/* Service 2: B2B Branding */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className={`service-section bg-transparent mb-6 ${
        expandedService === 1 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(1)} data-testid="button-service-2">
          <span className="text-2xl font-bold text-white/40 mr-6">02</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">Commercially Minded</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 1 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <p className="text-white/90 mb-4 text-[20px] text-left" data-testid="text-b2b-branding-description">
            Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.
          </p>
        </div>
      </section>
          </div>

          {/* Service 3: Crowdfunding Campaigns */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className={`service-section bg-transparent mb-8 ${
        expandedService === 2 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(2)} data-testid="button-service-3">
          <span className="text-2xl font-bold text-white/40 mr-6">03</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">A Charitable Heart</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 2 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <p className="text-white/90 mb-4 text-[20px] text-left" data-testid="text-crowdfunding-campaigns-description">From strategy to execution, we build campaigns that defy the expected, make an impact with the right audience, and inspire people to join your cause.</p>
        </div>
          </section>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-cta-title">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
            Let's discuss your project and explore how our specialized expertise can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-start-project">
                Start Your Project
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted" data-testid="button-view-work">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}