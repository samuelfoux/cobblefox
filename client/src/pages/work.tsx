import { useState } from "react";
import WorkCard from "@/components/ui/work-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Work() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "JTeen 2026 crowdfunding campaign success celebration",
      tags: [
        { text: "Crowdfunding", color: "primary" as const },
        { text: "Campaign Strategy", color: "secondary" as const }
      ],
      title: "JTeen 2026 Campaign",
      description: "Comprehensive campaign strategy including brand identity, video production, social media assets, and donor database management. Delivered end-to-end campaign support with measurable results.",
      year: "2025",
      category: "crowdfunding",
      delay: "stagger-1"
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Brand transformation project showing before and after designs",
      tags: [
        { text: "D2C Branding", color: "primary" as const },
        { text: "Visual Identity", color: "secondary" as const }
      ],
      title: "Brand Transformation Project",
      description: "Complete brand overhaul for a direct-to-consumer startup, including logo design, packaging, digital assets, and brand guidelines that increased customer engagement by 300%.",
      year: "2024",
      category: "d2c",
      delay: "stagger-2"
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Tech startup corporate rebranding materials",
      tags: [
        { text: "B2B", color: "primary" as const },
        { text: "Corporate Identity", color: "secondary" as const }
      ],
      title: "Tech Startup Rebrand",
      description: "Strategic rebranding for a B2B SaaS company targeting enterprise clients. Developed new visual identity, messaging framework, and sales materials that improved conversion rates by 150%.",
      year: "2024",
      category: "b2b",
      delay: "stagger-3"
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Innovation campaign crowdfunding success metrics",
      tags: [{ text: "Crowdfunding", color: "secondary" as const }],
      title: "Innovation Campaign",
      description: "Raised $2.5M for a revolutionary product launch through strategic campaign management, creative storytelling, and targeted marketing across multiple channels.",
      year: "2024",
      category: "crowdfunding",
      delay: "stagger-4"
    },
    {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "E-commerce brand launch for sustainable fashion",
      tags: [
        { text: "D2C", color: "primary" as const },
        { text: "E-commerce", color: "secondary" as const }
      ],
      title: "E-commerce Launch",
      description: "Complete brand and e-commerce platform development for sustainable fashion brand. Created cohesive brand experience that drove 200% increase in online sales within 6 months.",
      year: "2023",
      category: "d2c",
      delay: "stagger-1"
    },
    {
      id: 6,
      imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      imageAlt: "Professional services firm B2B marketing transformation",
      tags: [
        { text: "B2B", color: "primary" as const },
        { text: "Professional Services", color: "secondary" as const }
      ],
      title: "Professional Services Transformation",
      description: "Complete marketing transformation for established consulting firm. Developed thought leadership strategy, LinkedIn content, and sales materials that generated 40% more qualified leads.",
      year: "2023",
      category: "b2b",
      delay: "stagger-2"
    }
  ];

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "crowdfunding", label: "Crowdfunding" },
    { value: "d2c", label: "D2C Branding" },
    { value: "b2b", label: "B2B Branding" }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-work-hero-title">
              Our <span className="text-primary">Work</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-work-hero-description">
              Explore our portfolio of successful campaigns and brand transformations that have 
              driven exceptional results for our clients across various industries.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 fade-in">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={filter === category.value ? "default" : "outline"}
                onClick={() => setFilter(category.value)}
                className={
                  filter === category.value
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border text-foreground hover:bg-muted"
                }
                data-testid={`button-filter-${category.value}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <WorkCard
                key={project.id}
                {...project}
                size="small"
              />
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground" data-testid="text-no-projects">
                No projects found for the selected category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-featured-case-title">
              Featured Case Study
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-featured-case-description">
              Deep dive into one of our most successful campaigns and the strategy behind its success
            </p>
          </div>
          
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border fade-in stagger-2">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Badge className="bg-primary/10 text-primary px-3 py-1" data-testid="badge-featured-category">
                    Crowdfunding Campaign
                  </Badge>
                  <Badge className="bg-secondary/10 text-secondary px-3 py-1" data-testid="badge-featured-type">
                    Full Service
                  </Badge>
                </div>
                
                <h3 className="text-3xl font-bold text-card-foreground mb-6" data-testid="text-featured-title">
                  JTeen 2026 Campaign: A Complete Success Story
                </h3>
                
                <div className="space-y-4 text-muted-foreground mb-8">
                  <p data-testid="text-featured-description-1">
                    The JTeen 2026 campaign represents the pinnacle of our crowdfunding expertise. 
                    This comprehensive project included everything from initial strategy development 
                    to post-launch optimization and donor relationship management.
                  </p>
                  <p data-testid="text-featured-description-2">
                    Our team delivered over 25 unique deliverables including campaign videos, 
                    social media assets, email marketing campaigns, and branded materials. 
                    The project showcased our ability to manage complex, multi-faceted campaigns 
                    that require coordination across multiple channels and stakeholders.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1" data-testid="text-featured-stat-1">25+</div>
                    <div className="text-sm text-muted-foreground">Deliverables</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary mb-1" data-testid="text-featured-stat-2">6</div>
                    <div className="text-sm text-muted-foreground">Campaign Videos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1" data-testid="text-featured-stat-3">£13.2K</div>
                    <div className="text-sm text-muted-foreground">Project Value</div>
                  </div>
                </div>
                
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-view-full-case">
                  View Full Case Study
                </Button>
              </div>
              
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="JTeen campaign team celebrating successful launch" 
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid="img-featured-case"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-results-title">
              Our Results
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-results-description">
              The numbers speak for themselves - consistent results across all our client engagements
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center fade-in stagger-1">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-campaigns">
                50+
              </div>
              <div className="text-muted-foreground">Successful Campaigns</div>
            </div>
            <div className="text-center fade-in stagger-2">
              <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-result-funds">
                £2M+
              </div>
              <div className="text-muted-foreground">Total Funds Raised</div>
            </div>
            <div className="text-center fade-in stagger-3">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-brands">
                25+
              </div>
              <div className="text-muted-foreground">Brands Transformed</div>
            </div>
            <div className="text-center fade-in stagger-4">
              <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-result-satisfaction">
                98%
              </div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
