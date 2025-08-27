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
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24 fade-in">
            <h2 className="text-6xl lg:text-7xl font-light text-black mb-8 tracking-tight" data-testid="text-services-title">
              What We Do
            </h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed" data-testid="text-services-description">
              Three core competencies. Endless creative possibilities. Every project gets our full strategic attention.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-0 border border-gray-100">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="fade-in">
              <h2 className="text-6xl lg:text-7xl font-light text-black mb-8 tracking-tight" data-testid="text-about-title">
                About Cobblefox
              </h2>
              <p className="text-2xl text-gray-600 mb-12 leading-relaxed font-light" data-testid="text-about-description">
                We don't just create pretty designs. We build brands that perform. Through strategic thinking, 
                creative excellence, and meticulous execution, we transform ambitious businesses into market leaders. 
                Every touchpoint is an opportunity to elevate your brand.
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-left">
                  <div className="text-5xl font-light text-black mb-3" data-testid="text-stat-campaigns">£5M+</div>
                  <div className="text-lg text-gray-600">Raised for Charities</div>
                </div>
                <div className="text-left">
                  <div className="text-5xl font-light text-secondary mb-3" data-testid="text-stat-funds">2 Years</div>
                  <div className="text-lg text-gray-600">Record Achievement</div>
                </div>
                <div className="text-left">
                  <div className="text-5xl font-light text-black mb-3" data-testid="text-stat-satisfaction">100%</div>
                  <div className="text-lg text-gray-600">Strategic Focus</div>
                </div>
              </div>
            </div>
            
            <div className="fade-in stagger-2">
              <div className="bg-white p-16 border border-gray-100">
                <div className="text-center">
                  <h3 className="text-4xl font-light text-black mb-6 tracking-tight">Portfolio Highlights</h3>
                  <div className="space-y-6 text-left">
                    <div>
                      <h4 className="text-xl font-medium text-black mb-2">Brand Lift</h4>
                      <p className="text-gray-600">Sharpened visual identity and tone to match premium, modern brands</p>
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-secondary mb-2">Social Strategy</h4>
                      <p className="text-gray-600">Planned and executed full content systems for consistent growth</p>
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-black mb-2">Creative Direction</h4>
                      <p className="text-gray-600">End-to-end photoshoot leadership and asset creation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
