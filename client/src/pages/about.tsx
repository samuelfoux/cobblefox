import { CheckCircle, TrendingUp, Users, Lightbulb } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: TrendingUp,
      title: "Data-Driven Strategy",
      description: "Every campaign is built on solid research and measurable objectives."
    },
    {
      icon: Users,
      title: "Collaborative Approach",
      description: "We work as an extension of your team, ensuring alignment at every step."
    },
    {
      icon: Lightbulb,
      title: "Creative Excellence",
      description: "Innovative solutions that break through the noise and drive engagement."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-about-hero-title">
              About <span className="text-white">Cobblefox</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-about-hero-description">
              We're a specialised marketing agency that believes in the power of focused expertise, 
              delivering exceptional results through strategic thinking and creative execution.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-story-title">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p data-testid="text-story-paragraph-1">
                  Founded with a vision to revolutionise marketing through focused expertise, 
                  Cobblefox emerged from the belief that specialised knowledge delivers superior results. 
                  Rather than spreading ourselves thin across every marketing discipline, we've concentrated 
                  our efforts on three critical areas where we can make the biggest impact.
                </p>
                <p data-testid="text-story-paragraph-2">
                  Our journey began when we recognised that too many agencies tried to be everything 
                  to everyone, leading to mediocre results. We chose a different path - deep expertise 
                  in crowdfunding campaigns, D2C branding, and B2B positioning. This focus has allowed 
                  us to develop unparalleled insights and deliver consistently exceptional outcomes.
                </p>
                <p data-testid="text-story-paragraph-3">
                  Today, we're proud to work with innovative brands and ambitious entrepreneurs who 
                  share our commitment to excellence. Every campaign we launch, every brand we build, 
                  and every strategy we develop is a testament to the power of focused expertise.
                </p>
              </div>
            </div>
            
            <div className="fade-in stagger-2">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Cobblefox team collaborating in modern office space" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-story"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-values-title">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-values-description">
              The principles that guide everything we do and shape how we work with our clients
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className={`bg-card rounded-2xl p-8 shadow-lg border border-border fade-in stagger-${index + 1}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4" data-testid={`text-value-${index}-title`}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-value-${index}-description`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-team-title">
              Our Approach
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-team-description">
              We combine strategic thinking with creative execution to deliver campaigns that not only 
              look great but drive real business results.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Team brainstorming session with creative materials" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                data-testid="img-approach"
              />
            </div>
            
            <div className="fade-in stagger-2">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2" data-testid="text-approach-research-title">
                      Research-First Methodology
                    </h4>
                    <p className="text-muted-foreground" data-testid="text-approach-research-description">
                      We begin every project with comprehensive research to understand your market, 
                      audience, and competitive landscape.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2" data-testid="text-approach-strategy-title">
                      Strategic Development
                    </h4>
                    <p className="text-muted-foreground" data-testid="text-approach-strategy-description">
                      Our strategies are built on data and insights, ensuring every decision is backed 
                      by evidence and aligned with your goals.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2" data-testid="text-approach-execution-title">
                      Flawless Execution
                    </h4>
                    <p className="text-muted-foreground" data-testid="text-approach-execution-description">
                      We bring strategies to life through meticulous execution, continuous optimization, 
                      and transparent communication throughout the process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-6" data-testid="text-stats-title">
              Our Track Record
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-stats-description">
              Numbers that reflect our commitment to delivering exceptional results for our clients
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center fade-in stagger-1">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-campaigns">
                50+
              </div>
              <div className="text-muted-foreground">Campaigns Launched</div>
            </div>
            <div className="text-center fade-in stagger-2">
              <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-stat-funds">
                £2M+
              </div>
              <div className="text-muted-foreground">Funds Raised</div>
            </div>
            <div className="text-center fade-in stagger-3">
              <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-clients">
                25+
              </div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center fade-in stagger-4">
              <div className="text-4xl font-bold text-secondary mb-2" data-testid="text-stat-satisfaction">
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
