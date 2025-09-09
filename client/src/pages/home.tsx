import { useState } from "react";
import { Rocket, Store, Building, ChevronDown } from "lucide-react";
import VideoHero from "@/components/ui/video-hero";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import bulletPoint from "@assets/Cobblefox Charity Portfolio_20250909_140828_0000_1757423361051.png";
import backgroundVideo from "@assets/Purple_20250909_142024_0001_1757424050674.mp4";
import aboutBackgroundVideo from "@assets/Purple_20250909_142749_0002_1757424505140.mp4";

export default function Home() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const toggleService = (serviceIndex: number) => {
    setExpandedService(expandedService === serviceIndex ? null : serviceIndex);
  };
  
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
      <div className="relative">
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
              <div className="text-center mb-16 fade-in">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-services-title">
                  Our Services
                </h2>
                <p className="text-xl text-white/70 max-w-3xl mx-auto" data-testid="text-services-description">We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
              </div>
            </div>
          </section>

              <section className={`service-section bg-transparent ${
        expandedService === 0 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(0)} data-testid="button-service-1">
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
            <div>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-d2c-branding-description">
                Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.
              </p>
              <ul className="grid md:grid-cols-2 gap-4">
                {services[0].features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <img src={bulletPoint} alt="" className="w-4 h-4 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

          {/* Service 2: B2B Branding */}
          <section className={`service-section bg-transparent ${
        expandedService === 1 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(1)} data-testid="button-service-2">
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
            <div>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-b2b-branding-description">
                Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.
              </p>
              <ul className="grid md:grid-cols-2 gap-4">
                {services[1].features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <img src={bulletPoint} alt="" className="w-4 h-4 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

          {/* Service 3: Crowdfunding Campaigns */}
          <section className={`service-section bg-transparent ${
        expandedService === 2 ? 'expanded' : (expandedService !== null ? 'collapsed' : '')
      }`}>
        <div className="service-header" onClick={() => toggleService(2)} data-testid="button-service-3">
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
            <div>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-crowdfunding-campaigns-description">
                End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects.
              </p>
              <ul className="grid md:grid-cols-2 gap-4">
                {services[2].features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <img src={bulletPoint} alt="" className="w-4 h-4 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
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
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-2" data-testid="text-stat-campaigns">50+</div>
                      <div className="text-sm text-white/70">Campaigns Launched</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-2" data-testid="text-stat-funds">£2M+</div>
                      <div className="text-sm text-white/70">Funds Raised</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-2" data-testid="text-stat-satisfaction">98%</div>
                      <div className="text-sm text-white/70">Client Satisfaction</div>
                    </div>
                  </div>
                </div>
                
                <div className="fade-in stagger-2">
                  <img 
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                    alt="Marketing agency team working collaboratively on strategy" 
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
