import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface DecodeOverlayProps {
  className?: string;
  tintColor?: string;
  opacity?: number;
}

export function DecodeOverlay({ className, tintColor = "rgba(138, 0, 255, 0.4)", opacity = 0.3 }: DecodeOverlayProps) {
  const [lines, setLines] = useState<string[]>([]);
  const intervalRefs = useRef<(NodeJS.Timeout | null)[]>([]);
  const isRunning = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(){}[]<>?/\\|~`';
  
  const codeLines = [
    '// Cobblefox Brand Engine v3.2.1',
    'import { Strategy, Creative, Campaign } from "./marketing";',
    'import { Analytics, Insights, Growth } from "./science";',
    '',
    'class BrandBuilder {',
    '  constructor(client, objectives) {',
    '    this.client = client;',
    '    this.objectives = objectives;',
    '    this.strategy = new Strategy();',
    '    this.creative = new Creative();',
    '    this.analytics = new Analytics();',
    '  }',
    '',
    '  analyzeAudience() {',
    '    const demographics = this.analytics.getDemographics();',
    '    const behavioral = this.analytics.getBehavioralData();',
    '    const psychographic = this.analytics.getPsychographics();',
    '    return { demographics, behavioral, psychographic };',
    '  }',
    '',
    '  developStrategy(audienceData) {',
    '    const positioning = this.strategy.createPositioning(audienceData);',
    '    const messaging = this.strategy.developMessaging(positioning);',
    '    const channels = this.strategy.selectChannels(audienceData);',
    '    return { positioning, messaging, channels };',
    '  }',
    '',
    '  createCampaign(strategy) {',
    '    const visuals = this.creative.designVisuals(strategy.positioning);',
    '    const copy = this.creative.writeCopy(strategy.messaging);',
    '    const assets = this.creative.buildAssets(visuals, copy);',
    '    return new Campaign(assets, strategy.channels);',
    '  }',
    '',
    '  async launchCampaign(campaign) {',
    '    try {',
    '      const results = await campaign.deploy();',
    '      this.analytics.trackPerformance(results);',
    '      return this.optimizeCampaign(results);',
    '    } catch (error) {',
    '      console.error("Campaign launch failed:", error);',
    '      return this.handleLaunchError(error);',
    '    }',
    '  }',
    '',
    '  optimizeCampaign(performance) {',
    '    const insights = this.analytics.generateInsights(performance);',
    '    const optimizations = this.strategy.recommendOptimizations(insights);',
    '    return this.applyOptimizations(optimizations);',
    '  }',
    '',
    '  measureSuccess() {',
    '    const roi = this.analytics.calculateROI();',
    '    const brandLift = this.analytics.measureBrandLift();',
    '    const engagement = this.analytics.getEngagementMetrics();',
    '    return { roi, brandLift, engagement };',
    '  }',
    '}',
    '',
    'const marketingConfig = {',
    '  artComponents: [',
    '    "visual_identity", "creative_concepts",',
    '    "brand_storytelling", "design_systems"',
    '  ],',
    '  scienceComponents: [',
    '    "audience_analysis", "performance_tracking",',
    '    "a_b_testing", "conversion_optimization"',
    '  ],',
    '  integrationPoints: [',
    '    "strategy_alignment", "creative_briefing",',
    '    "data_driven_insights", "iterative_improvement"',
    '  ]',
    '};',
    '',
    'async function transformBrand(clientData) {',
    '  const builder = new BrandBuilder(clientData.client, clientData.objectives);',
    '  ',
    '  console.log("🎨 Analyzing audience and market positioning...");',
    '  const audience = builder.analyzeAudience();',
    '  ',
    '  console.log("🧪 Developing data-driven strategy...");',
    '  const strategy = builder.developStrategy(audience);',
    '  ',
    '  console.log("✨ Creating compelling campaign assets...");',
    '  const campaign = builder.createCampaign(strategy);',
    '  ',
    '  console.log("🚀 Launching optimized campaign...");',
    '  const results = await builder.launchCampaign(campaign);',
    '  ',
    '  console.log("📊 Measuring success and ROI...");',
    '  const success = builder.measureSuccess();',
    '  ',
    '  return {',
    '    campaign: results,',
    '    performance: success,',
    '    status: "Brand transformation complete"',
    '  };',
    '}',
    '',
    '// Initialize Cobblefox transformation engine',
    'const cobblefox = {',
    '  art: marketingConfig.artComponents,',
    '  science: marketingConfig.scienceComponents,',
    '  integration: marketingConfig.integrationPoints,',
    '  transform: transformBrand',
    '};',
    '',
    'export default cobblefox;',
    '// End of Brand Engine'
  ];

  // Store extended content for animation
  const [extendedContent, setExtendedContent] = useState<string[]>([]);

  const animateLine = (lineIndex: number) => {
    if (lineIndex >= extendedContent.length) return;
    
    const originalText = extendedContent[lineIndex];
    let currentIteration = 0;
    const totalIterations = Math.max(15, originalText.length);
    
    if (intervalRefs.current[lineIndex]) {
      clearInterval(intervalRefs.current[lineIndex]!);
    }

    intervalRefs.current[lineIndex] = setInterval(() => {
      if (!isRunning.current || prefersReducedMotion) return;
      
      const animatedText = originalText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          
          if (index < currentIteration) {
            return originalText[index];
          }
          
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setLines(prev => {
        const newLines = [...prev];
        newLines[lineIndex] = animatedText;
        return newLines;
      });
      
      currentIteration += 0.5;

      if (currentIteration >= totalIterations) {
        setLines(prev => {
          const newLines = [...prev];
          newLines[lineIndex] = originalText;
          return newLines;
        });
        
        // Start the next cycle after a brief pause
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateLine(lineIndex);
          }
        }, 2000 + Math.random() * 3000); // Random delay between 2-5 seconds
        
        if (intervalRefs.current[lineIndex]) {
          clearInterval(intervalRefs.current[lineIndex]!);
          intervalRefs.current[lineIndex] = null;
        }
      }
    }, 40);
  };

  useEffect(() => {
    // Generate extended content
    const extended = [];
    for (let i = 0; i < 4; i++) {
      extended.push(...codeLines);
      if (i < 3) {
        extended.push('');
        extended.push('// ==========================================');
        extended.push(''); 
      }
    }
    setExtendedContent(extended);
    
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Initialize lines with extended content
    setLines(extended);
    intervalRefs.current = new Array(extended.length).fill(null);
    
    // Start animations with staggered delays (only if motion is allowed)
    if (!mediaQuery.matches) {
      // Animate every 5th line to create spread-out animation effect
      extended.forEach((_, index) => {
        if (index % 5 === 0) { // Only animate every 5th line for performance
          setTimeout(() => {
            if (isRunning.current && !prefersReducedMotion) {
              animateLine(index);
            }
          }, (index / 5) * 200); // Stagger start times
        }
      });
    }

    return () => {
      isRunning.current = false;
      mediaQuery.removeEventListener('change', handleChange);
      intervalRefs.current.forEach(interval => {
        if (interval) clearInterval(interval);
      });
    };
  }, []);

  return (
    <div 
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden",
        className
      )}
      style={{
        backgroundColor: tintColor,
        mixBlendMode: 'overlay'
      }}
    >
      <div className="w-full h-full p-4">
        <div 
          className="font-mono text-xs leading-[1.4] select-none whitespace-pre opacity-60 h-full"
          style={{
            color: `rgba(255, 255, 255, ${opacity})`,
          }}
          aria-hidden="true"
          role="presentation"
        >
          {(prefersReducedMotion ? extendedContent : lines).map((line, index) => (
            <div key={index} className="min-h-[1.2rem]">
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}