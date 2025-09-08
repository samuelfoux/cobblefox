import { Rocket, Store, Building, Video, Mail, Target } from "lucide-react";
import ServiceCard from "@/components/ui/service-card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import ScrollAnimate from "@/components/ui/scroll-animate";
import ServiceNumber from "@/components/ui/service-number";

export default function Services() {
  const mainServices = [
    {
      icon: Store,
      title: "D2C Branding",
      description: "Direct-to-consumer brand development that creates authentic connections with your audience. From visual identity to digital experiences that convert browsers into loyal customers.",
      features: [
        "Brand identity development",
        "Visual design systems",
        "Digital asset creation",
        "E-commerce optimisation",
        "Performance marketing",
        "Customer journey mapping",
        "Conversion rate optimisation"
      ],
      linkText: "Learn More",
      color: "secondary" as const
    },
    {
      icon: Building,
      title: "B2B Branding",
      description: "Strategic brand positioning for business markets. We develop compelling narratives and professional identities that resonate with decision-makers and drive business growth.",
      features: [
        "Corporate identity systems",
        "Marketing collateral design",
        "LinkedIn content strategy",
        "Thought leadership campaigns",
        "Sales enablement materials",
        "Trade show & event branding",
        "Digital transformation support"
      ],
      linkText: "Learn More",
      color: "primary" as const
    },
    {
      icon: Rocket,
      title: "Crowdfunding Campaigns",
      description: "End-to-end campaign management from strategy and creative development to execution and optimisation. We've helped raise millions for innovative projects across various platforms.",
      features: [
        "Campaign strategy & planning",
        "Creative development & storytelling",
        "Video production & animation",
        "Social media activation",
        "Email marketing campaigns",
        "Donor database management",
        "Performance analytics & optimisation"
      ],
      linkText: "Learn More",
      color: "primary" as const
    }
  ];

  const additionalServices = [
    {
      icon: Video,
      title: "Video Production",
      description: "Professional video content that tells your story and drives engagement across all platforms."
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Strategic email campaigns that nurture leads and maintain strong relationships with your audience."
    },
    {
      icon: Target,
      title: "Performance Analytics",
      description: "Data-driven insights and optimisation strategies to maximise your campaign performance and ROI."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Large Section Number */}
        <div className="section-number">01</div>
        
        {/* Animated Neon Background */}
        <div className="neon-bg">
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
        </div>
        
        {/* Geometric Shapes */}
        <div className="geometric-shape triangle absolute top-32 right-32 opacity-20"></div>
        <div className="geometric-shape w-20 h-20 rounded-full absolute bottom-20 left-20 opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimate animation="fade-in" className="text-center">
            <h1 className="text-6xl lg:text-8xl font-black text-white mb-8" data-testid="text-services-hero-title">
              Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-2xl text-white/80 max-w-4xl mx-auto mb-12 leading-relaxed" data-testid="text-services-hero-description">
              We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.
            </p>
            <Link href="/contact">
              <Button className="enhanced-button bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 text-xl hover:scale-105 transition-all duration-300" data-testid="button-get-started">
                Get Started Today
              </Button>
            </Link>
          </ScrollAnimate>
        </div>
      </section>

      {/* Main Services - Dramatic Layout */}
      <section className="py-32 relative overflow-hidden">
        {/* Large Section Number */}
        <div className="section-number">02</div>
        
        {/* Animated Neon Background */}
        <div className="neon-bg">
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-32">
            {mainServices.map((service, index) => (
              <div key={index} className="relative">
                {/* Service in T&P style horizontal card layout */}
                <ScrollAnimate animation="fade-in" delay={200}>
                  <div className="tp-service-card mx-auto max-w-5xl">
                    <div className="tp-service-number">{String(index + 1).padStart(2, '0')}</div>
                    
                    <div className="grid lg:grid-cols-3 gap-12 items-start mt-8">
                      {/* Content */}
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-4 mb-6">
                          <service.icon className="h-16 w-16 text-purple-400" />
                          <h2 className="text-4xl font-bold text-white" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                            {service.title}
                          </h2>
                        </div>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                          {service.description}
                        </p>
                        
                        {/* Features in T&P style */}
                        <div className="grid md:grid-cols-2 gap-4 mb-8">
                          {service.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center gap-4">
                              <div className="tp-feature-bullet"></div>
                              <span className="text-gray-300" data-testid={`text-feature-${featureIndex}`}>
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        <Link href="/contact">
                          <button className="text-purple-400 hover:text-pink-400 font-semibold flex items-center gap-2 transition-all duration-300 hover:gap-4 text-lg">
                            {service.linkText}
                            <span className="transition-transform duration-300 hover:translate-x-1">→</span>
                          </button>
                        </Link>
                      </div>
                      
                      {/* Image */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl blur-2xl"></div>
                        <img 
                          src={index === 0 
                            ? "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                            : index === 1
                            ? "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                            : "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                          }
                          alt={`${service.title} service illustration`}
                          className="relative rounded-2xl w-full h-auto transition-all duration-500 hover:scale-105"
                          data-testid={`img-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                        />
                      </div>
                    </div>
                  </div>
                </ScrollAnimate>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Large Section Number */}
        <div className="section-number">03</div>
        
        {/* Animated Neon Background */}
        <div className="neon-bg">
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
          <div className="neon-orb"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimate animation="fade-in" className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black text-white mb-8" data-testid="text-additional-services-title">
              Additional <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed" data-testid="text-additional-services-description">
              Supporting services that complement our core offerings and ensure comprehensive campaign success
            </p>
          </ScrollAnimate>
          
          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <ScrollAnimate 
                key={index} 
                animation="scale-up" 
                delay={index * 150}
                className="relative"
              >
                <div className="tp-service-card group text-center">
                  <div className="tp-service-number">{String(index + 4).padStart(2, '0')}</div>
                  
                  <div className="mt-8">
                    <service.icon className="h-12 w-12 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                      {service.title}
                    </h3>
                    <p className="text-gray-300" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-process-title">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-process-description">
              A proven methodology that ensures every project delivers exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "Understanding your goals, audience, and market landscape" },
              { step: "02", title: "Strategy", description: "Developing a comprehensive plan tailored to your objectives" },
              { step: "03", title: "Creation", description: "Bringing your campaign to life with compelling creative assets" },
              { step: "04", title: "Optimization", description: "Continuous improvement based on performance data and insights" }
            ].map((phase, index) => (
              <div key={index} className={`text-center fade-in stagger-${index + 1}`}>
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold" data-testid={`text-process-step-${index + 1}`}>
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`text-process-phase-${index + 1}-title`}>
                  {phase.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-process-phase-${index + 1}-description`}>
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
