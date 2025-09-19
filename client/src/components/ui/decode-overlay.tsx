import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface DecodeOverlayProps {
  className?: string;
  tintColor?: string;
  opacity?: number;
}

export function DecodeOverlay({ className, tintColor = "rgba(138, 0, 255, 0.4)", opacity = 0.4 }: DecodeOverlayProps) {
  const [lines, setLines] = useState<string[]>([]);
  const intervalRefs = useRef<(NodeJS.Timeout | null)[]>([]);
  const isRunning = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(){}[]<>?/\\|~`';
  
  // Helper to extend lines to fill screen width
  const extendLineToWidth = (line: string, targetWidth: number = 140) => {
    if (line.length >= targetWidth) return line;
    
    const padding = targetWidth - line.length;
    const randomChars = Array.from({ length: padding }, () => 
      characters[Math.floor(Math.random() * characters.length)]
    ).join('');
    
    return line + ' ' + randomChars;
  };

  const codeLines = [
    'function createBrand(client, objectives) { return new BrandBuilder(client, objectives); }',
    'const strategy = analyzeAudience(demographics, behavioral, psychographic);',
    'if (audience.engaged && campaign.optimized) { return launchSuccess(design, strategy); }',
    'campaign.launch().then(results => analytics.trackPerformance(results));',
    'const insights = analytics.generateInsights(performance.data);',
    'brand.transform(strategy, creative, insights).catch(handleLaunchError);',
    'results.optimize(insights, strategy.recommendations);',
    'success.measure({ roi: analytics.calculateROI(), brandLift: metrics.lift });',
    'const marketingPower = { art: "creative vision", science: "data insights" };',
    'export { cobblefox, BrandBuilder, Campaign, Analytics } from "./marketing";',
    'import { Strategy, Creative, Insights, Growth } from "./science/engine";',
    'class BrandBuilder extends MarketingEngine implements CampaignManager {',
    'await campaign.deploy(assets, channels).then(trackResults);',
    'console.log("🎨 Analyzing audience and market positioning...");',
    'console.log("🧪 Developing data-driven strategy...");',
    'console.log("✨ Creating compelling campaign assets...");',
    'console.log("🚀 Launching optimized campaign...");',
    'console.log("📊 Measuring success and ROI...");',
    'const cobblefox = { art: components.art, science: components.science };',
    'return { campaign: results, performance: success, status: "complete" };'
  ].map(line => extendLineToWidth(line));

  const animateLine = (lineIndex: number) => {
    if (!isRunning.current || prefersReducedMotion || lineIndex >= codeLines.length) return;
    
    const originalText = codeLines[lineIndex];
    let currentIteration = 0;
    const totalIterations = Math.max(20, originalText.length);
    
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
      
      currentIteration += 0.4;

      if (currentIteration >= totalIterations) {
        setLines(prev => {
          const newLines = [...prev];
          newLines[lineIndex] = originalText;
          return newLines;
        });
        
        // Immediately start the next cycle for constant movement
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateLine(lineIndex);
          }
        }, 800 + Math.random() * 1200); // Shorter delay for constant movement
        
        if (intervalRefs.current[lineIndex]) {
          clearInterval(intervalRefs.current[lineIndex]!);
          intervalRefs.current[lineIndex] = null;
        }
      }
    }, 35);
  };

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Create enough lines to fill the screen vertically
    const extendedLines = [];
    for (let i = 0; i < 40; i++) { // More lines for full coverage
      extendedLines.push(codeLines[i % codeLines.length]);
    }
    
    // Initialize lines
    setLines(extendedLines);
    intervalRefs.current = new Array(extendedLines.length).fill(null);
    
    // Start animations on ALL lines for constant movement (only if motion is allowed)
    if (!mediaQuery.matches) {
      extendedLines.forEach((_, index) => {
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateLine(index);
          }
        }, index * 100); // Stagger start times slightly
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
      <div className="w-full h-full flex flex-col justify-start">
        {(prefersReducedMotion ? codeLines : lines).map((line, index) => (
          <div
            key={index}
            className="font-mono text-sm md:text-base lg:text-lg leading-tight select-none opacity-60 w-full whitespace-nowrap overflow-hidden"
            style={{
              color: `rgba(255, 255, 255, ${opacity})`,
              minHeight: '1.6rem'
            }}
            aria-hidden="true"
            role="presentation"
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}