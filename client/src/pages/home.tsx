import { Rocket, Store, Building } from "lucide-react";
import VideoHero from "@/components/ui/video-hero";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import ScrollAnimate from "@/components/ui/scroll-animate";
import ServiceNumber from "@/components/ui/service-number";

export default function Home() {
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
      <HeroSection />
      {/* Services Section - T&P Style */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Parallax Background */}
        <div className="parallax-bg"></div>
        
        {/* Animated Neon Background */}
        <div className="neon-bg">
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
        </div>
        
        {/* Morphing Shapes */}
        <div className="morph-shape absolute top-20 right-20 w-32 h-32 opacity-40"></div>
        <div className="morph-shape absolute bottom-40 left-10 w-24 h-24 opacity-30" style={{animationDelay: '4s'}}></div>
        <div className="geometric-shape triangle absolute top-1/2 right-1/3 opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimate animation="fade-in" className="text-center mb-20">
            <h2 className="text-5xl lg:text-7xl font-bold text-white mb-8" data-testid="text-services-title">
              Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed" data-testid="text-services-description">
              We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.
            </p>
          </ScrollAnimate>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {services.map((service, index) => (
              <ScrollAnimate 
                key={index} 
                animation="scale-up" 
                delay={index * 200}
                className="relative"
              >
                <div className="tp-service-card group">
                  <div className="tp-service-number">{String(index + 1).padStart(2, '0')}</div>
                  
                  <div className="mt-8 mb-6">
                    <service.icon className="h-12 w-12 text-purple-400 mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-4" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-8 leading-relaxed" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-4">
                        <div className="tp-feature-bullet"></div>
                        <span className="text-gray-300 text-sm" data-testid={`text-feature-${featureIndex}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="text-purple-400 hover:text-pink-400 font-semibold flex items-center gap-2 transition-colors duration-300 group-hover:gap-4">
                    Learn More
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>
      {/* About Section - Dramatic T&P Style */}
      <section className="py-32 bg-gradient-to-br from-purple-900/20 to-pink-900/20 relative overflow-hidden">
        {/* Large Section Number */}
        <div className="section-number">02</div>
        
        {/* Parallax Background */}
        <div className="parallax-bg"></div>
        
        {/* Animated Neon Background */}
        <div className="neon-bg">
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
        </div>
        
        {/* Morphing Shapes */}
        <div className="morph-shape absolute top-32 left-20 w-40 h-40 opacity-30" style={{animationDelay: '2s'}}></div>
        <div className="morph-shape absolute bottom-20 right-32 w-28 h-28 opacity-25" style={{animationDelay: '6s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <ScrollAnimate animation="slide-left" delay={200}>
              <div className="space-y-8">
                <h2 className="text-6xl lg:text-7xl font-black text-white mb-8" data-testid="text-about-title">
                  About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Cobblefox</span>
                </h2>
                <p className="text-2xl text-white/90 leading-relaxed" data-testid="text-about-description">
                  We're a specialised marketing agency that believes in the power of focused expertise. 
                  Rather than trying to be everything to everyone, we've honed our skills in three critical areas 
                  that drive real business growth.
                </p>
                
                {/* Enhanced Stats */}
                <div className="grid grid-cols-3 gap-8 mt-12">
                  <ScrollAnimate animation="scale-up" delay={400}>
                    <div className="text-center p-6 bg-black/30 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                      <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2" data-testid="text-stat-campaigns">50+</div>
                      <div className="text-white/70 font-medium">Campaigns Launched</div>
                    </div>
                  </ScrollAnimate>
                  <ScrollAnimate animation="scale-up" delay={500}>
                    <div className="text-center p-6 bg-black/30 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                      <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2" data-testid="text-stat-funds">£2M+</div>
                      <div className="text-white/70 font-medium">Funds Raised</div>
                    </div>
                  </ScrollAnimate>
                  <ScrollAnimate animation="scale-up" delay={600}>
                    <div className="text-center p-6 bg-black/30 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                      <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2" data-testid="text-stat-satisfaction">98%</div>
                      <div className="text-white/70 font-medium">Client Satisfaction</div>
                    </div>
                  </ScrollAnimate>
                </div>
              </div>
            </ScrollAnimate>
            
            <ScrollAnimate animation="slide-right" delay={400}>
              <div className="relative">
                {/* Abstract geometric background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-3xl blur-3xl"></div>
                <div className="relative bg-black/40 backdrop-blur-2xl border border-purple-500/30 rounded-3xl p-8">
                  <img 
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                    alt="Marketing agency team working collaboratively on strategy" 
                    className="rounded-2xl w-full h-auto transition-all duration-500 hover:scale-105"
                    data-testid="img-about"
                  />
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>
    </div>
  );
}
