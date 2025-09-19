import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface DecodeOverlayProps {
  className?: string;
  tintColor?: string;
  opacity?: number;
}

export function DecodeOverlay({ className, tintColor = "rgba(138, 0, 255, 0.8)", opacity = 0.4 }: DecodeOverlayProps) {
  const [lines, setLines] = useState<string[]>([]);
  const intervalRefs = useRef<(NodeJS.Timeout | null)[]>([]);
  const isRunning = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [charsPerLine, setCharsPerLine] = useState(180);
  
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(){}[]<>?/\\|~`';
  
  const baseCodeLines = [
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
    'console.log("Analyzing audience and market positioning...");',
    'console.log("Developing data-driven strategy...");',
    'console.log("Creating compelling campaign assets...");',
    'console.log("Launching optimized campaign...");',
    'console.log("Measuring success and ROI...");',
    'const cobblefox = { art: components.art, science: components.science };',
    'return { campaign: results, performance: success, status: "complete" };'
  ];

  // Helper to extend lines to fill container width
  const extendLineToWidth = (line: string, targetChars: number): string => {
    if (line.length >= targetChars) return line.substring(0, targetChars);
    
    const padding = targetChars - line.length;
    const randomChars = Array.from({ length: padding }, () => 
      characters[Math.floor(Math.random() * characters.length)]
    ).join('');
    
    return line + randomChars;
  };

  const animateLine = (lineIndex: number) => {
    if (!isRunning.current || prefersReducedMotion || lineIndex >= lines.length) return;
    
    const originalText = lines[lineIndex];
    let currentIteration = 0;
    const totalIterations = Math.max(20, originalText.length);
    
    if (intervalRefs.current[lineIndex]) {
      clearInterval(intervalRefs.current[lineIndex]!);
    }

    intervalRefs.current[lineIndex] = setInterval(() => {
      if (!isRunning.current || prefersReducedMotion) return;
      
      const animatedText = originalText
        .split('')
        .map((char: string, index: number) => {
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
        }, 800 + Math.random() * 1200);
        
        if (intervalRefs.current[lineIndex]) {
          clearInterval(intervalRefs.current[lineIndex]!);
          intervalRefs.current[lineIndex] = null;
        }
      }
    }, 35);
  };

  // Calculate characters per line based on container width
  const updateCharsPerLine = () => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      
      // Create a temporary element to measure actual character width
      const measureElement = document.createElement('span');
      measureElement.style.visibility = 'hidden';
      measureElement.style.position = 'absolute';
      measureElement.style.whiteSpace = 'nowrap';
      measureElement.className = 'font-mono text-sm md:text-base lg:text-lg';
      measureElement.textContent = 'M'.repeat(10); // Use 10 M characters for measurement
      
      containerRef.current.appendChild(measureElement);
      const charWidth = measureElement.offsetWidth / 10;
      containerRef.current.removeChild(measureElement);
      
      const calculatedChars = Math.floor(containerWidth / charWidth);
      setCharsPerLine(Math.max(80, calculatedChars)); // Minimum 80 chars
    }
  };

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);

    // Set up ResizeObserver to track container width
    const resizeObserver = new ResizeObserver(() => {
      updateCharsPerLine();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
      updateCharsPerLine(); // Initial calculation
    }

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    // Reset running state
    isRunning.current = true;
    
    // Create lines that fill the container width
    const extendedLines = [];
    for (let i = 0; i < 60; i++) { // More lines for full coverage
      const baseLine = baseCodeLines[i % baseCodeLines.length];
      extendedLines.push(extendLineToWidth(baseLine, charsPerLine));
    }
    
    // Initialize lines
    setLines(extendedLines);
    intervalRefs.current = new Array(extendedLines.length).fill(null);
    
    // Start animations on ALL lines for constant movement (only if motion is allowed)
    if (!prefersReducedMotion) {
      extendedLines.forEach((_, index) => {
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateLine(index);
          }
        }, index * 100); // Stagger start times slightly
      });
    }

    return () => {
      intervalRefs.current.forEach(interval => {
        if (interval) clearInterval(interval);
      });
    };
  }, [charsPerLine, prefersReducedMotion]);

  return (
    <div 
      ref={containerRef}
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden z-10",
        className
      )}
    >
      {/* Color overlay to blend video with background */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          backgroundColor: tintColor,
          mixBlendMode: 'normal',
          opacity: opacity
        }}
      />
      
      {/* Decode text layer */}
      <div className="absolute inset-0 w-full h-full flex flex-col justify-between" style={{ zIndex: 5 }}>
        {lines.map((line: string, index: number) => (
          <div
            key={index}
            className="font-mono text-sm md:text-base lg:text-lg leading-tight select-none w-full whitespace-nowrap overflow-hidden"
            style={{
              color: `rgba(255, 255, 255, 0.85)`,
              minHeight: '1.2rem',
              flex: '1 0 auto'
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