import { useState, useRef, useEffect } from "react";
import { Rocket, Store, Building, ChevronDown } from "lucide-react";
import VideoHero from "@/components/ui/video-hero";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import { AnimatedText } from "@/components/ui/animated-text";
import { DecodeOverlay } from "@/components/ui/decode-overlay";
import bulletPoint from "@assets/Cobblefox Charity Portfolio_20250909_140828_0000_1757423361051.png";
const backgroundVideo = "/cultural-pulse.mp4";
import aboutImage from "@assets/worker_1757434655097.png";

export default function Home() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleService = (serviceIndex: number) => {
    setExpandedService(expandedService === serviceIndex ? null : serviceIndex);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && videoRef.current) {
          const video = videoRef.current;
          video.preload = "metadata";
          video.load();
          video.play().catch(error => {
            console.log("Video autoplay blocked:", error);
          });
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
      <div ref={sectionRef} className="relative overflow-hidden bg-black" style={{ minHeight: '100vh' }}>
        {/* Background video */}
        <video 
          ref={videoRef}
          className="video-effects"
          loop 
          muted 
          playsInline
          preload="none"
          onError={(e) => console.error("Video error:", e)}
          onCanPlay={() => console.log("Video can play")}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            filter: 'brightness(1.8) contrast(1.15)'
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
        
        {/* Content overlay */}
        <div className="relative z-10 pb-20">
          {/* Services Section Header */}
          <section className="pt-32 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-left mb-8 fade-in">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-10" data-testid="text-services-title">We stay on the cultural pulse to create work that's one step ahead.</h2>
                <p className="text-xl text-white/70 max-w-3xl" data-testid="text-services-description">Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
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
            <AnimatedText className="text-lg font-semibold text-white">Brand Champions</AnimatedText>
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
            <AnimatedText className="text-lg font-semibold text-white">Commercially Minded</AnimatedText>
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
            <AnimatedText className="text-lg font-semibold text-white">A Charitable Heart</AnimatedText>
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
      {/* About Section */}
      <div style={{backgroundColor: '#8a00ff'}} className="relative overflow-hidden">
          <section className="py-20 relative isolate">
            {/* Section-wide decode overlay for seamless video integration */}
            <DecodeOverlay 
              className="z-0" 
              tintColor="rgba(138, 0, 255, 0.35)" 
              opacity={0.3}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-end">
                <div className="fade-in">
                  <div className="relative" style={{ zIndex: 100 }}>
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#ffffff', filter: 'brightness(2.0)', textShadow: '0 2px 4px rgba(0,0,0,0.8)', fontWeight: '900', backgroundColor: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '0.5rem' }} data-testid="text-about-title">We believe great marketing is both an art and a science.</h2>
                    <p className="text-xl mb-6 leading-relaxed" style={{ color: '#ffffff', filter: 'brightness(2.0)', textShadow: '0 2px 4px rgba(0,0,0,0.8)', fontWeight: '600', backgroundColor: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '0.5rem' }} data-testid="text-about-description">At Cobblefox, we bring our full creative and strategic expertise to every project, leveraging audience insights to craft campaigns that resonate with consumers and businesses alike.</p>
                  </div>
                  
                  {/* Science Section Video */}
                  <div className="max-w-4xl relative group cursor-pointer ml-8 -mt-4">
                    <video 
                      autoPlay
                      loop 
                      muted 
                      playsInline
                      className="w-full h-auto rounded-xl overflow-hidden decode-video-effect"
                      style={{ 
                        backgroundColor: '#8a00ff',
                        filter: 'brightness(1.02) contrast(0.98)'
                      }}
                      data-testid="video-science-section"
                      onTimeUpdate={(e) => {
                        const video = e.target as HTMLVideoElement;
                        if (video.currentTime >= 2.8) {
                          video.currentTime = 0;
                        }
                      }}
                    >
                      <source src="/scientistv_1758277739086.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
                
                <div className="fade-in stagger-2 relative z-40">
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
  );
}
