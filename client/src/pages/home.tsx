import { Rocket, Store, Building } from "lucide-react";
import VideoHero from "@/components/ui/video-hero";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function Home() {
  const service1 = useIntersectionObserver({ threshold: 0.5, triggerOnce: false });
  const service2 = useIntersectionObserver({ threshold: 0.5, triggerOnce: false });
  const service3 = useIntersectionObserver({ threshold: 0.5, triggerOnce: false });
  
  const services = [
    {
      icon: Store,
      title: "D2C Branding",
      description: "Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.",
      features: [
        "Brand identity development",
        "Digital asset creation",
        "E-commerce optimisation",
        "Performance marketing"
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
        "Corporate identity systems",
        "Marketing collateral design",
        "LinkedIn content strategy",
        "Thought leadership campaigns"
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
        "Campaign strategy & planning",
        "Video production & storytelling",
        "Social media activation",
        "Donor database management"
      ],
      linkText: "Learn More",
      delay: "stagger-3",
      color: "primary" as const
    }
  ];


  return (
    <div className="-mt-16">
      <VideoHero />
      
      {/* Enhanced Hero Section with Video Background */}
      <section className="relative min-h-screen bg-black overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
          data-testid="video-background"
        >
          <source src="/attached_assets/vid2_1757369408192.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10">
          <HeroSection />
        </div>
      </section>
      {/* Services Section Header */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto" data-testid="text-services-description">We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
          </div>
        </div>
      </section>

      {/* Service 1: D2C Branding */}
      <section className={`service-section bg-black ${
        service1.isVisible ? 'expanded' : (service2.isVisible || service3.isVisible ? 'collapsed' : '')
      }`} ref={service1.ref}>
        <div className="service-header">
          <span className="text-2xl font-bold text-white/40 mr-6">01</span>
          <div className="flex items-center gap-3">
            <Store className="h-4 w-4 text-secondary" />
            <h3 className="text-lg font-semibold text-white">D2C Branding</h3>
          </div>
        </div>
        
        <div className="service-full-content">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <Store className="h-8 w-8 text-secondary" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-d2c-branding-title">
                D2C Branding
              </h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-d2c-branding-description">
                Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {services[0].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&h=500" 
                alt="D2C Branding illustration" 
                className="rounded-xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 2: B2B Branding */}
      <section className={`service-section bg-black ${
        service2.isVisible ? 'expanded' : (service3.isVisible ? 'collapsed' : '')
      }`} ref={service2.ref}>
        <div className="service-header">
          <span className="text-2xl font-bold text-white/40 mr-6">02</span>
          <div className="flex items-center gap-3">
            <Building className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold text-white">B2B Branding</h3>
          </div>
        </div>
        
        <div className="service-full-content">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-b2b-branding-title">
                B2B Branding
              </h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-b2b-branding-description">
                Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {services[1].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&h=500" 
                alt="B2B Branding illustration" 
                className="rounded-xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 3: Crowdfunding Campaigns */}
      <section className={`service-section bg-black ${service3.isVisible ? 'expanded' : ''}`} ref={service3.ref}>
        <div className="service-header">
          <span className="text-2xl font-bold text-white/40 mr-6">03</span>
          <div className="flex items-center gap-3">
            <Rocket className="h-4 w-4 text-primary" />
            <h3 className="text-lg font-semibold text-white">Crowdfunding Campaigns</h3>
          </div>
        </div>
        
        <div className="service-full-content">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Rocket className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="text-crowdfunding-campaigns-title">
                Crowdfunding Campaigns
              </h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-crowdfunding-campaigns-description">
                End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {services[2].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-white/70 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&h=500" 
                alt="Crowdfunding Campaigns illustration" 
                className="rounded-xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-about-title">
                About Cobblefox
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="text-about-description">
                We're a specialised marketing agency that believes in the power of focused expertise. 
                Rather than trying to be everything to everyone, we've honed our skills in three critical areas 
                that drive real business growth.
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
  );
}
