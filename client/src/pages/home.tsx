import { Rocket, Store, Building } from "lucide-react";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import WorkCard from "@/components/ui/work-card";

export default function Home() {
  const services = [
    {
      icon: Rocket,
      title: "Crowdfunding Campaigns",
      description: "End-to-end campaign management from strategy and creative development to execution and optimization. We've helped raise millions for innovative projects.",
      features: [
        "Campaign strategy & planning",
        "Video production & storytelling",
        "Social media activation",
        "Donor database management"
      ],
      linkText: "View Campaign Work",
      delay: "stagger-1",
      color: "primary" as const
    },
    {
      icon: Store,
      title: "D2C Branding",
      description: "Direct-to-consumer brand development that creates authentic connections. From visual identity to digital experiences that convert browsers into loyal customers.",
      features: [
        "Brand identity development",
        "Digital asset creation",
        "E-commerce optimization",
        "Performance marketing"
      ],
      linkText: "Explore D2C Projects",
      delay: "stagger-2",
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
      linkText: "See B2B Solutions",
      delay: "stagger-3",
      color: "primary" as const
    }
  ];

  const featuredWork = [
    {
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Successful crowdfunding campaign team celebration",
      tags: [
        { text: "Crowdfunding", color: "primary" as const },
        { text: "Campaign Strategy", color: "secondary" as const }
      ],
      title: "JTeen 2026 Campaign",
      description: "Comprehensive campaign strategy including brand identity, video production, social media assets, and donor database management. Delivered end-to-end campaign support with measurable results.",
      year: "2025",
      delay: "stagger-1"
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Modern brand design elements and materials laid out on desk",
      tags: [
        { text: "D2C Branding", color: "primary" as const },
        { text: "Visual Identity", color: "secondary" as const }
      ],
      title: "Brand Transformation Project",
      description: "Complete brand overhaul for a direct-to-consumer startup, including logo design, packaging, digital assets, and brand guidelines that increased customer engagement by 300%.",
      year: "2024",
      delay: "stagger-2"
    }
  ];

  const additionalWork = [
    {
      imageUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      imageAlt: "Corporate branding materials including business cards and letterhead",
      tags: [{ text: "B2B", color: "primary" as const }],
      title: "Tech Startup Rebrand",
      description: "Strategic rebranding for a B2B SaaS company targeting enterprise clients.",
      delay: "stagger-3",
      size: "small" as const
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      imageAlt: "Crowdfunding success charts and analytics dashboard",
      tags: [{ text: "Crowdfunding", color: "secondary" as const }],
      title: "Innovation Campaign",
      description: "Raised $2.5M for a revolutionary product launch through strategic campaign management.",
      delay: "stagger-4",
      size: "small" as const
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      imageAlt: "Brand design process with sketches and creative materials",
      tags: [{ text: "D2C", color: "primary" as const }],
      title: "E-commerce Launch",
      description: "Complete brand and e-commerce platform development for sustainable fashion brand.",
      delay: "stagger-1",
      size: "small" as const
    }
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-description">
              We specialize in three core areas that drive brand success and meaningful engagement
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-work-title">
              Featured Work
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-work-description">
              Explore our recent campaigns and brand transformations that have driven exceptional results
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {featuredWork.map((work, index) => (
              <WorkCard key={index} {...work} />
            ))}
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {additionalWork.map((work, index) => (
              <WorkCard key={index} {...work} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-about-title">
                About Cobblefox
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-about-description">
                We're a specialized marketing agency that believes in the power of focused expertise. 
                Rather than trying to be everything to everyone, we've honed our skills in three critical areas 
                that drive real business growth.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-campaigns">50+</div>
                  <div className="text-sm text-muted-foreground">Campaigns Launched</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2" data-testid="text-stat-funds">£2M+</div>
                  <div className="text-sm text-muted-foreground">Funds Raised</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground mb-2" data-testid="text-stat-satisfaction">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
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
