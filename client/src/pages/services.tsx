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
      <section className="py-20 hero-gradient gradient-bg-1 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimate animation="fade-in" className="text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-services-hero-title">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="text-services-hero-description">
              We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about your brand, our integrated methodology will help you lead the conversation.
            </p>
            <Link href="/contact">
              <Button className="enhanced-button bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-get-started">
                Get Started Today
              </Button>
            </Link>
          </ScrollAnimate>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 gradient-bg-2 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {mainServices.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <ScrollAnimate 
                  animation={index % 2 === 0 ? "slide-left" : "slide-right"}
                  delay={200}
                  className={index % 2 === 1 ? 'lg:col-start-2' : ''}
                >
                  <div className="flex items-start gap-6">
                    <ServiceNumber number={String(index + 1).padStart(2, '0')} />
                    <div className="flex-1">
                      <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${service.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'}`}>
                        <service.icon className={`h-8 w-8 ${service.color === 'primary' ? 'text-primary' : 'text-secondary'}`} />
                      </div>
                      <h2 className="text-4xl font-bold text-foreground mb-6" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-8" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                        {service.description}
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 mb-8">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${service.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`} />
                            <span className="text-sm text-muted-foreground" data-testid={`text-feature-${featureIndex}`}>
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Link href="/contact">
                        <Button 
                          variant="outline" 
                          className="border-border text-foreground hover:bg-muted"
                          data-testid={`button-${service.title.toLowerCase().replace(/\s+/g, '-')}-contact`}
                        >
                          {service.linkText}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </ScrollAnimate>
                
                <ScrollAnimate 
                  animation={index % 2 === 0 ? "slide-right" : "slide-left"}
                  delay={400}
                  className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}
                >
                  <div className="relative">
                    <img 
                      src={index === 0 
                        ? "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                        : index === 1
                        ? "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                        : "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                      }
                      alt={`${service.title} service illustration`}
                      className="rounded-2xl shadow-2xl w-full h-auto transition-transform duration-300 hover:scale-105"
                      data-testid={`img-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/10 to-transparent"></div>
                  </div>
                </ScrollAnimate>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30 gradient-bg-3 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimate animation="fade-in" className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-additional-services-title">
              Additional Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-additional-services-description">
              Supporting services that complement our core offerings and ensure comprehensive campaign success
            </p>
          </ScrollAnimate>
          
          <div className="grid md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <ScrollAnimate 
                key={index} 
                animation="scale-up" 
                delay={index * 150}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 shadow-lg border border-border text-center transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-4 group-hover:text-primary transition-colors duration-300" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-${service.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                    {service.description}
                  </p>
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
