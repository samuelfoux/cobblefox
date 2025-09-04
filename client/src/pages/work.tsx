import { useState } from "react";
import WorkCard from "@/components/ui/work-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Work() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      imageUrl: "/fox-tail.png",
      imageAlt: "JTeen 2024 crowdfunding campaign",
      tags: [
        { text: "Crowdfunding", color: "primary" as const },
        { text: "Email Marketing", color: "secondary" as const }
      ],
      title: "JTeen 2024 Campaign",
      description: "Comprehensive crowdfunding campaign including fundraising strategies, monthly creative collateral, email marketing, and annual fun run campaign management.",
      year: "2024",
      category: "crowdfunding",
      delay: "stagger-1"
    },
    {
      id: 2,
      imageUrl: "/fox-tail.png",
      imageAlt: "Clubhouse crowdfunding campaigns",
      tags: [
        { text: "Brand Strategy", color: "primary" as const },
        { text: "Personal Branding", color: "secondary" as const }
      ],
      title: "Clubhouse Campaigns",
      description: "Ongoing crowdfunding campaigns with monthly creative collateral, weekly brand strategy, content creation, and personal branding support.",
      year: "2023-25",
      category: "crowdfunding",
      delay: "stagger-2"
    },
    {
      id: 3,
      imageUrl: "/fox-tail.png",
      imageAlt: "Hasmonean crowdfunding campaign",
      tags: [
        { text: "Fundraising", color: "primary" as const },
        { text: "Education", color: "secondary" as const }
      ],
      title: "Hasmonean Campaign",
      description: "Strategic fundraising campaign focused on community engagement and donor relationship management for educational institution.",
      year: "2024",
      category: "crowdfunding",
      delay: "stagger-3"
    },
    {
      id: 4,
      imageUrl: "/fox-tail.png",
      imageAlt: "CHAZAK crowdfunding campaigns",
      tags: [
        { text: "Creative Collateral", color: "primary" as const },
        { text: "Brand Strategy", color: "secondary" as const }
      ],
      title: "CHAZAK Campaigns",
      description: "Multi-year fundraising campaigns with monthly creative collateral and ongoing brand strategy development for community organisation.",
      year: "2023-25",
      category: "crowdfunding",
      delay: "stagger-4"
    },
    {
      id: 5,
      imageUrl: "/fox-tail.png",
      imageAlt: "Heichal Habesht branding project",
      tags: [
        { text: "Brand Identity", color: "primary" as const },
        { text: "Creative Collateral", color: "secondary" as const }
      ],
      title: "Heichal Habesht",
      description: "Complete branding overhaul with monthly creative collateral to maintain consistent brand presence for community organisation.",
      year: "2024",
      category: "branding",
      delay: "stagger-1"
    },
    {
      id: 6,
      imageUrl: "/fox-tail.png",
      imageAlt: "Hatzola Edgware campaign materials",
      tags: [
        { text: "Brochure Design", color: "primary" as const },
        { text: "Email Marketing", color: "secondary" as const }
      ],
      title: "Hatzola Edgware Campaign",
      description: "Annual Rosh Hashana campaign including professional brochure design and comprehensive email marketing strategy for emergency services organisation.",
      year: "2024",
      category: "marketing",
      delay: "stagger-2"
    }
  ];

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "crowdfunding", label: "Crowdfunding" },
    { value: "branding", label: "Branding" },
    { value: "marketing", label: "Marketing" }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-work-hero-title">
              Our Work
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-work-hero-description">
              Explore our portfolio of successful campaigns and brand transformations that have 
              driven exceptional results for our clients across various industries.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-black border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 fade-in">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={filter === category.value ? "default" : "outline"}
                onClick={() => setFilter(category.value)}
                className={
                  filter === category.value
                    ? "bg-primary text-black hover:bg-primary/90"
                    : "border-gray-700 text-white hover:bg-gray-800"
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
      <section className="py-20 bg-black">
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
              <p className="text-xl text-white/70" data-testid="text-no-projects">
                No projects found for the selected category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-white mb-6" data-testid="text-featured-case-title">
              Featured Case Study
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-featured-case-description">
              Deep dive into one of our most successful campaigns and the strategy behind its success
            </p>
          </div>
          
          <div className="bg-black/20 rounded-2xl p-8 md:p-12 shadow-lg border border-white/10 fade-in stagger-2">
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
                
                <h3 className="text-3xl font-bold text-white mb-6" data-testid="text-featured-title">
                  JTeen 2024 Campaign
                </h3>
                
                <div className="space-y-4 text-white/80 mb-8">
                  <p data-testid="text-featured-description-1">
                    Comprehensive crowdfunding campaign management including fundraising strategies, 
                    monthly creative collateral, and email marketing campaigns.
                  </p>
                  <p data-testid="text-featured-description-2">
                    We also managed their annual fun run campaign and provided ongoing brand strategy 
                    and content support throughout the year.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1" data-testid="text-featured-stat-1">12</div>
                    <div className="text-sm text-white/70">Months Campaign</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1" data-testid="text-featured-stat-2">4</div>
                    <div className="text-sm text-white/70">Core Services</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1" data-testid="text-featured-stat-3">1</div>
                    <div className="text-sm text-white/70">Annual Event</div>
                  </div>
                </div>
                
                <Button className="bg-white text-black hover:bg-white/90" data-testid="button-view-full-case">
                  View Full Case Study
                </Button>
              </div>
              
              <div>
                <div className="bg-gradient-to-br from-primary/20 to-black rounded-xl shadow-lg w-full h-80 flex items-center justify-center">
                  <img 
                    src="/fox-tail.png" 
                    alt="JTeen campaign branding" 
                    className="h-32 w-auto opacity-50"
                    data-testid="img-featured-case"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-white mb-6" data-testid="text-results-title">
              Our Results
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto" data-testid="text-results-description">
              The numbers speak for themselves - consistent results across all our client engagements
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center fade-in stagger-1">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-campaigns">
                50+
              </div>
              <div className="text-white/70">Successful Campaigns</div>
            </div>
            <div className="text-center fade-in stagger-2">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-funds">
                £2M+
              </div>
              <div className="text-white/70">Total Funds Raised</div>
            </div>
            <div className="text-center fade-in stagger-3">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-brands">
                25+
              </div>
              <div className="text-white/70">Brands Transformed</div>
            </div>
            <div className="text-center fade-in stagger-4">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-result-satisfaction">
                98%
              </div>
              <div className="text-white/70">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
