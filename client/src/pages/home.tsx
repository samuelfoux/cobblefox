import { useState, useEffect, useRef } from "react";
import { Rocket, Store, Building, ChevronDown } from "lucide-react";
import VideoHero from "@/components/ui/video-hero";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import bulletPoint from "@assets/Cobblefox Charity Portfolio_20250909_140828_0000_1757423361051.png";
import backgroundVideo from "@assets/Purple_20250909_142024_0001_1757424050674.mp4";
import aboutBackgroundVideo from "@assets/Purple_20250909_142749_0002_1757424505140.mp4";
import aboutImage from "@assets/worker_1757434655097.png";

export default function Home() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const serviceRefs = useRef<HTMLElement[]>([]);

  const toggleService = (serviceIndex: number) => {
    setExpandedService(expandedService === serviceIndex ? null : serviceIndex);
  };

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!servicesContainerRef.current) return;
          
          const containerRect = servicesContainerRef.current.getBoundingClientRect();
          const scrollProgress = Math.max(0, Math.min(1, -containerRect.top / (containerRect.height - window.innerHeight)));
          
          // Determine which service should be expanded based on scroll progress with smoother transitions
          if (scrollProgress < 0.2) {
            setExpandedService(0);
          } else if (scrollProgress < 0.4) {
            setExpandedService(1);
          } else if (scrollProgress < 0.6) {
            setExpandedService(2);
          } else {
            setExpandedService(null);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll(); // Initial call to set state
          } else {
            window.removeEventListener('scroll', handleScroll);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (servicesContainerRef.current) {
      observer.observe(servicesContainerRef.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);
  
  const services = [
    {
      icon: Store,
      title: "D2C Branding",
      description: "Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.",
      features: [
        "Brand Identity Development",
        "Digital Asset Creation",
        "E-commerce Optimisation",
        "Performance Marketing"
      ],
      linkText: "Learn More",
      delay: "stagger-1",
      color: "secondary" as const
    },
    {
      icon: Building,
      title: "B2B Branding",
      description: "Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.",
      features: [
        "Corporate Identity Systems",
        "Marketing Collateral Design",
        "LinkedIn Content Strategy",
        "Thought Leadership Campaigns"
      ],
      linkText: "Learn More",
      delay: "stagger-2",
      color: "primary" as const
    },
    {
      icon: Rocket,
      title: "Crowdfunding Campaigns",
      description: "End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects.",
      features: [
        "Campaign Strategy",
        "Video Production & Storytelling",
        "Social Media Activation",
        "Donor Database Management"
      ],
      linkText: "Learn More",
      delay: "stagger-3",
      color: "primary" as const
    }
  ];


  return (
    <div className="-mt-16">
      <VideoHero />
      <HeroSection />
      {/* Services Section - with background video */}
      <div ref={servicesContainerRef} className="relative sticky-services-container">
        {/* Background video */}
        <video 
          className="absolute inset-0 w-full h-full object-cover z-0 brightness-150"
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
        
        {/* Content overlay */}
        <div className="relative z-10">
          {/* Services Section Header */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-left mb-16 fade-in">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-services-title">We stay on the cultural pulse to create work that's one step ahead.</h2>
                <p className="text-xl text-white/70 max-w-3xl" data-testid="text-services-description">Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
              </div>
            </div>
          </section>

              <section className={`service-section bg-transparent ${
        expandedService === 0 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" data-testid="button-service-1">
          <span className="text-2xl font-bold text-white/40 mr-6">01</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">D2C Branding</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 0 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl text-white/90 mb-4 leading-relaxed" data-testid="text-d2c-branding-description">
              Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.
            </p>
          </div>
        </div>
      </section>

          {/* Service 2: B2B Branding */}
          <section className={`service-section bg-transparent ${
        expandedService === 1 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" data-testid="button-service-2">
          <span className="text-2xl font-bold text-white/40 mr-6">02</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">B2B Branding</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 1 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl text-white/90 mb-4 leading-relaxed" data-testid="text-b2b-branding-description">
              Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.
            </p>
          </div>
        </div>
      </section>

          {/* Service 3: Crowdfunding Campaigns */}
          <section className={`service-section bg-transparent ${
        expandedService === 2 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" data-testid="button-service-3">
          <span className="text-2xl font-bold text-white/40 mr-6">03</span>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="text-lg font-semibold text-white">Crowdfunding Campaigns</h3>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 2 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl text-white/90 mb-4 leading-relaxed" data-testid="text-crowdfunding-campaigns-description">
              End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects.
            </p>
          </div>
        </div>
          </section>
        </div>
      </div>
      {/* About Section - with background video */}
      <div className="relative">
        {/* Background video */}
        <video 
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src={aboutBackgroundVideo} type="video/mp4" />
        </video>
        
        {/* Content overlay */}
        <div className="relative z-10">
          <section className="py-20 bg-primary/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="fade-in">
                  <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-about-title">
                    About Cobblefox
                  </h2>
                  <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="text-about-description">
                    We believe great marketing is both an art and a science. It's why we bring our full creative 
                    and strategic expertise to every project, making audience insights something tangible and 
                    crafting campaigns that resonate with consumers and businesses alike.
                  </p>
                </div>
                
                <div className="fade-in stagger-2">
                  <img 
                    src={aboutImage} 
                    alt="Creative professional working on design projects" 
                    className="rounded-2xl shadow-2xl w-full h-auto"
                    data-testid="img-about"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
