import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface DecodeOverlayProps {
  className?: string;
  tintColor?: string;
  opacity?: number;
}

export function DecodeOverlay({ className, tintColor = "rgba(138, 0, 255, 0.4)", opacity = 0.3 }: DecodeOverlayProps) {
  const [grid, setGrid] = useState<string[][]>([]);
  const intervalRefs = useRef<(NodeJS.Timeout | null)[][]>([]);
  const isRunning = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(){}[]<>?/\\|~`';
  
  const codeSnippets = [
    'function createBrand()',
    'const strategy = analyze()',
    'if (audience.engaged)',
    'campaign.launch()',
    'analytics.track()',
    'brand.transform()',
    'results.optimize()',
    'success.measure()',
    '{ art: creative }',
    '{ science: data }',
    'export cobblefox',
    'import marketing',
    'class BrandBuilder',
    'await deploy()',
    'console.log(roi)',
    'return growth'
  ];

  // Calculate grid dimensions based on viewport
  const COLS = 12; // Number of columns across the full width
  const ROWS = 30; // Number of rows to ensure full height coverage

  const animateCell = (row: number, col: number) => {
    if (!isRunning.current || prefersReducedMotion) return;
    
    const originalText = codeSnippets[(row + col) % codeSnippets.length];
    let currentIteration = 0;
    const totalIterations = Math.max(10, originalText.length);
    
    if (intervalRefs.current[row] && intervalRefs.current[row][col]) {
      clearInterval(intervalRefs.current[row][col]!);
    }

    const intervalId = setInterval(() => {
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

      setGrid(prev => {
        const newGrid = prev.map(row => [...row]);
        if (newGrid[row]) {
          newGrid[row][col] = animatedText;
        }
        return newGrid;
      });
      
      currentIteration += 0.3;

      if (currentIteration >= totalIterations) {
        setGrid(prev => {
          const newGrid = prev.map(row => [...row]);
          if (newGrid[row]) {
            newGrid[row][col] = originalText;
          }
          return newGrid;
        });
        
        // Start the next cycle after a pause
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateCell(row, col);
          }
        }, 1500 + Math.random() * 3000);
        
        if (intervalRefs.current[row] && intervalRefs.current[row][col]) {
          clearInterval(intervalRefs.current[row][col]!);
          intervalRefs.current[row][col] = null;
        }
      }
    }, 50);

    if (!intervalRefs.current[row]) {
      intervalRefs.current[row] = [];
    }
    intervalRefs.current[row][col] = intervalId;
  };

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Initialize grid to fill entire area
    const initialGrid = [];
    for (let row = 0; row < ROWS; row++) {
      const gridRow = [];
      for (let col = 0; col < COLS; col++) {
        gridRow.push(codeSnippets[(row + col) % codeSnippets.length]);
      }
      initialGrid.push(gridRow);
    }
    
    setGrid(initialGrid);
    intervalRefs.current = Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
    
    // Start animations across the entire grid (only if motion is allowed)
    if (!mediaQuery.matches) {
      // Animate random cells throughout the grid for a distributed effect
      for (let i = 0; i < ROWS * COLS * 0.15; i++) { // Animate 15% of cells
        const row = Math.floor(Math.random() * ROWS);
        const col = Math.floor(Math.random() * COLS);
        setTimeout(() => {
          if (isRunning.current && !prefersReducedMotion) {
            animateCell(row, col);
          }
        }, Math.random() * 2000); // Random start times for organic feel
      }
    }

    return () => {
      isRunning.current = false;
      mediaQuery.removeEventListener('change', handleChange);
      intervalRefs.current.forEach(row => {
        if (row) {
          row.forEach(interval => {
            if (interval) clearInterval(interval);
          });
        }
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
      <div className="w-full h-full grid grid-cols-12 gap-0 p-0">
        {grid.map((row, rowIndex) => 
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="font-mono text-xs leading-tight select-none truncate opacity-50"
              style={{
                color: `rgba(255, 255, 255, ${opacity})`,
                minHeight: '1.5rem'
              }}
              aria-hidden="true"
              role="presentation"
            >
              {cell}
            </div>
          ))
        )}
      </div>
    </div>
  );
}