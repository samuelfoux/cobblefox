import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  children: string;
  className?: string;
}

export function AnimatedText({ children, className, ...props }: AnimatedTextProps) {
  const [displayText, setDisplayText] = useState(children);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

  const startAnimation = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const originalText = children;
    let currentIteration = 0;
    const totalIterations = Math.max(8, originalText.length);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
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

      setDisplayText(animatedText);
      currentIteration += 1/3;

      if (currentIteration >= totalIterations) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setDisplayText(originalText);
        setIsAnimating(false);
      }
    }, 50);
  };

  const resetText = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setDisplayText(children);
    setIsAnimating(false);
  };

  useEffect(() => {
    setDisplayText(children);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [children]);

  return (
    <span
      className={cn(className, 'cursor-pointer')}
      onMouseEnter={startAnimation}
      onMouseLeave={resetText}
      {...props}
    >
      {displayText}
    </span>
  );
}