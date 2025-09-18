import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';

interface AnimatedButtonProps {
  children: string;
  className?: string;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  onClick?: () => void;
  asChild?: boolean;
  [key: string]: any;
}

interface AnimatedTextProps {
  children: string;
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  [key: string]: any;
}

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=<>?';

export function AnimatedButton({ 
  children, 
  className, 
  variant = 'default',
  size = 'default',
  onClick,
  ...props 
}: AnimatedButtonProps) {
  const [displayText, setDisplayText] = useState(children);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const originalText = children;
    const textLength = originalText.length;
    let iteration = 0;
    
    intervalRef.current = setInterval(() => {
      setDisplayText(() => 
        originalText
          .split('')
          .map((letter, index) => {
            if (index < iteration) {
              return originalText[index];
            }
            return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          })
          .join('')
      );

      if (iteration >= textLength) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setDisplayText(originalText);
        setIsAnimating(false);
      }

      iteration += 1 / 3;
    }, 30);
  };

  const resetText = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (!isAnimating) {
      setDisplayText(children);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      onMouseEnter={startAnimation}
      onMouseLeave={resetText}
      {...props}
    >
      {displayText}
    </Button>
  );
}

// AnimatedText component for use inside other interactive elements
export function AnimatedText({ 
  children, 
  className,
  ...props 
}: AnimatedTextProps) {
  const [displayText, setDisplayText] = useState(children);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const originalText = children;
    const textLength = originalText.length;
    let iteration = 0;
    
    intervalRef.current = setInterval(() => {
      setDisplayText(() => 
        originalText
          .split('')
          .map((letter, index) => {
            if (index < iteration) {
              return originalText[index];
            }
            return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          })
          .join('')
      );

      if (iteration >= textLength) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setDisplayText(originalText);
        setIsAnimating(false);
      }

      iteration += 1 / 3;
    }, 30);
  };

  const resetText = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (!isAnimating) {
      setDisplayText(children);
    }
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
      className={className}
      onMouseEnter={startAnimation}
      onMouseLeave={resetText}
      {...props}
    >
      {displayText}
    </span>
  );
}