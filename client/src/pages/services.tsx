import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/ui/animated-text";
import { Link } from "wouter";
const backgroundVideo = "/cultural-pulse.mp4";
import bulletPoint from "@assets/Cobblefox Charity Portfolio_20250909_140828_0000_1757423361051.png";

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleService = (index: number) => {
    setExpandedService(expandedService === index ? null : index);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Try to play mobile video if it exists
          if (mobileVideoRef.current) {
            const mobileVideo = mobileVideoRef.current;
            mobileVideo.preload = "metadata";
            mobileVideo.load();
            mobileVideo.play().catch(error => {
              console.log("Mobile video autoplay blocked:", error);
            });
          }
          // Try to play desktop video if it exists
          if (desktopVideoRef.current) {
            const desktopVideo = desktopVideoRef.current;
            desktopVideo.preload = "metadata";
            desktopVideo.load();
            desktopVideo.play().catch(error => {
              console.log("Desktop video autoplay blocked:", error);
            });
          }
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
      <div ref={sectionRef} className="relative overflow-hidden bg-black" style={{ minHeight: '100vh' }}>
        {/* Mobile: Video background with bright filters */}
        <div className="block sm:hidden" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          filter: 'brightness(1.6) contrast(1.2) saturate(1.1)'
        }}>
          <video 
            ref={mobileVideoRef}
            loop 
            muted 
            playsInline
            preload="metadata"
            onError={(e) => console.error("Mobile video error:", e)}
            onCanPlay={() => console.log("Mobile video can play")}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          onLoadedData={(video) => {
            if (video.target instanceof HTMLVideoElement) {
              video.target.playbackRate = 1.0;
            }
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
          Your browser does not support the video tag.
          </video>
        </div>
        
        {/* Desktop: Video background */}
        <div className="hidden sm:block" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          filter: 'brightness(1.1) contrast(1.0) saturate(1.1)'
        }}>
          <video 
            ref={desktopVideoRef}
            loop 
            muted 
            playsInline
            preload="none"
            onError={(e) => console.error("Desktop video error:", e)}
            onCanPlay={() => console.log("Desktop video can play")}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          onLoadedData={(video) => {
            if (video.target instanceof HTMLVideoElement) {
              video.target.playbackRate = 1.0;
            }
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
          Your browser does not support the video tag.
          </video>
        </div>
        
        {/* Desktop only: subtle overlay for video */}
        <div className="absolute inset-0 pointer-events-none z-[1] hidden sm:block" style={{ 
          background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.15) 35%, rgba(0,0,0,0.1) 100%)"
        }} />
        
        {/* Content overlay */}
        <div className="relative z-10 pb-20">
          {/* Services Section Header */}
          <section className="pt-48 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-left mb-8 fade-in">
                <div className="bg-black/20 backdrop-blur-[1px] rounded-md p-3 sm:bg-transparent sm:p-0">
                  <h2 className="text-4xl lg:text-5xl font-bold text-white mb-10 mt-8" data-testid="text-services-title">We stay on the cultural pulse to create work that's one step ahead.</h2>
                  <p className="text-xl text-white/70 max-w-3xl" data-testid="text-services-description">Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
                </div>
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
            <AnimatedText className="text-lg font-semibold text-white">
              Brand Champions
            </AnimatedText>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 0 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <p className="text-white/90 mb-4 text-[20px] text-left" data-testid="text-d2c-branding-description">Brand development that creates authentic connections. From building lasting identities to developing performance strategies that raise brand equity and make your brand unforgettable.</p>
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
            <AnimatedText className="text-lg font-semibold text-white">
              Commercially Minded
            </AnimatedText>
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
            <AnimatedText className="text-lg font-semibold text-white">
              A Charitable Heart
            </AnimatedText>
          </div>
          <ChevronDown className={`h-5 w-5 text-white/40 transition-transform duration-300 ${
            expandedService === 2 ? 'rotate-180' : ''
          }`} />
        </div>
        
        <div className="service-full-content">
          <p className="text-white/90 mb-4 text-[20px] text-left" data-testid="text-crowdfunding-campaigns-description">The Charity Sector is where we first started, and it remains close to our hearts. From strategy to execution, we build purpose-first crowdfunding campaigns that defy the expected, make an impact with the right audience, and inspire people to join your cause.</p>
        </div>
          </section>
          </div>
        </div>
      </div>
    </div>
  );
}