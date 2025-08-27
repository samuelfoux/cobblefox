import { Rocket, Store, Building } from "lucide-react";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";

export default function Home() {
  const services = [
    {
      icon: Rocket,
      title: "Crowdfunding Campaigns",
      description: "Strategic campaign orchestration that transforms ideas into funded realities. We've collectively helped charities raise £5M+ in just 2 years through meticulously planned, all-inclusive campaigns.",
      features: [
        "Strategic campaign planning & positioning",
        "Creative concept & content direction",
        "Photoshoot leadership & production",
        "Complete brand lift & social strategy"
      ],
      linkText: "Learn More",
      delay: "stagger-1",
      color: "primary" as const
    },
    {
      icon: Store,
      title: "D2C Branding",
      description: "Premium brand development that elevates service businesses. We sharpen visual identity and tone to match ambitious brands, creating reusable content libraries that keep pipelines warm.",
      features: [
        "Premium visual identity development",
        "Content strategy & social management",
        "Photoshoot creative direction",
        "Community management & growth"
      ],
      linkText: "Learn More",
      delay: "stagger-2",
      color: "secondary" as const
    },
    {
      icon: Building,
      title: "Website Design & Development",
      description: "Bespoke website design and development that forms our core expertise. Every site we build reflects strategic thinking, premium aesthetics, and conversion-focused user experience.",
      features: [
        "Custom website design & development",
        "Brand-first user experience",
        "Performance optimisation",
        "Ongoing creative consultancy"
      ],
      linkText: "Learn More",
      delay: "stagger-3",
      color: "primary" as const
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
              What We Do
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-description">
              Three core competencies. Endless creative possibilities. Every project gets our full strategic attention.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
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
                We don't just create pretty designs. We build brands that perform. Through strategic thinking, 
                creative excellence, and meticulous execution, we transform ambitious businesses into market leaders. 
                Every touchpoint is an opportunity to elevate your brand.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-campaigns">£5M+</div>
                  <div className="text-sm text-muted-foreground">Raised for Charities</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2" data-testid="text-stat-funds">2 Years</div>
                  <div className="text-sm text-muted-foreground">Record Achievement</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground mb-2" data-testid="text-stat-satisfaction">100%</div>
                  <div className="text-sm text-muted-foreground">Strategic Focus</div>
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
