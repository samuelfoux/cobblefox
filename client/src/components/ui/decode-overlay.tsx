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
    'function createBrand() {',
    '  const strategy = analyzeAudience();',
    '  const design = innovateCreativity();',
    '  const campaign = buildCampaign(strategy);',
    '  return launchSuccess(design, campaign);',
    '}',
    '',
    'const marketingPower = {',
    '  art: "creative vision",',
    '  science: "data insights",',
    '  result: "brand growth"',
    '};',
    '',
    'console.log("Transforming brands...");',
    'executeStrategy(marketingPower);'
  ];

  const animateLine = (lineIndex: number) => {
    const originalText = codeLines[lineIndex];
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
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Initialize lines
    setLines(codeLines);
    intervalRefs.current = new Array(codeLines.length).fill(null);
    
    // Start animations with staggered delays (only if motion is allowed)
    if (!mediaQuery.matches) {
      codeLines.forEach((_, index) => {
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateLine(index);
          }
        }, index * 300); // Stagger start times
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

  // Generate multiple columns of code to fill the entire area
  const generateFullAreaContent = () => {
    const displayLines = prefersReducedMotion ? codeLines : lines;
    const columns = [];
    const columnsCount = 4; // Number of columns across the width
    const rowsPerColumn = 20; // Number of rows per column

    for (let col = 0; col < columnsCount; col++) {
      const columnLines = [];
      for (let row = 0; row < rowsPerColumn; row++) {
        const lineIndex = (row + col * 3) % displayLines.length;
        columnLines.push(displayLines[lineIndex]);
      }
      columns.push(columnLines);
    }
    return columns;
  };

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
      <div className="grid grid-cols-4 gap-8 w-full h-full p-4">
        {generateFullAreaContent().map((column, colIndex) => (
          <div 
            key={colIndex}
            className="font-mono text-xs leading-relaxed select-none whitespace-pre opacity-60"
            style={{
              color: `rgba(255, 255, 255, ${opacity})`,
            }}
            aria-hidden="true"
            role="presentation"
          >
            {column.map((line, lineIndex) => (
              <div key={`${colIndex}-${lineIndex}`} className="min-h-[1.2rem]">
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}