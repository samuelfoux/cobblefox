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
      {/* Services Section */}
      <section className="py-20 bg-black gradient-bg-1 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimate animation="fade-in" className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto" data-testid="text-services-description">We stay on the cultural pulse to create work that's one step ahead. Whether it's a brand activation or a strategy that changes the way your audience think and feel about you, our integrated methodology will help you lead the conversation.</p>
          </ScrollAnimate>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScrollAnimate 
                key={index} 
                animation="scale-up" 
                delay={index * 200}
                className="flex flex-col items-center"
              >
                <ServiceNumber number={String(index + 1).padStart(2, '0')} />
                <ServiceCard {...service} />
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="py-20 bg-primary gradient-bg-3 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollAnimate animation="slide-left" delay={200}>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" data-testid="text-about-title">
                About Cobblefox
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="text-about-description">
                We're a specialised marketing agency that believes in the power of focused expertise. 
                Rather than trying to be everything to everyone, we've honed our skills in three critical areas 
                that drive real business growth.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <ScrollAnimate animation="scale-up" delay={400} className="text-center">
                  <div className="stat-counter text-3xl font-bold text-white mb-2" data-testid="text-stat-campaigns">50+</div>
                  <div className="text-sm text-white/70">Campaigns Launched</div>
                </ScrollAnimate>
                <ScrollAnimate animation="scale-up" delay={500} className="text-center">
                  <div className="stat-counter text-3xl font-bold text-white mb-2" data-testid="text-stat-funds">£2M+</div>
                  <div className="text-sm text-white/70">Funds Raised</div>
                </ScrollAnimate>
                <ScrollAnimate animation="scale-up" delay={600} className="text-center">
                  <div className="stat-counter text-3xl font-bold text-white mb-2" data-testid="text-stat-satisfaction">98%</div>
                  <div className="text-sm text-white/70">Client Satisfaction</div>
                </ScrollAnimate>
              </div>
            </ScrollAnimate>
            
            <ScrollAnimate animation="slide-right" delay={400}>
              <div className="relative group">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Marketing agency team working collaboratively on strategy" 
                  className="rounded-2xl shadow-2xl w-full h-auto transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_25px_60px_rgba(139,92,246,0.3)]"
                  data-testid="img-about"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>
    </div>
  );
}
