import React from 'react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

interface ScrollAnimateProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-in' | 'slide-left' | 'slide-right' | 'scale-up';
  delay?: number;
  threshold?: number;
  rootMargin?: string;
}

export default function ScrollAnimate({
  children,
  className = '',
  animation = 'fade-in',
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px'
}: ScrollAnimateProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold, rootMargin });

  const animationClass = `scroll-${animation}`;
  const visibilityClass = isVisible ? 'visible' : '';
  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${animationClass} ${visibilityClass} ${className}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
}