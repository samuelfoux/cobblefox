import { useState, useEffect } from "react";
import { Link } from "wouter";

export default function AnimatedLogo() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Hide logo when scrolled past the hero section
      const heroHeight = window.innerHeight * 1.1; // 110vh
      setIsVisible(currentScrollY < heroHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate animation progress (0 to 1) with easing
  const heroHeight = typeof window !== 'undefined' ? window.innerHeight * 1.1 : 1000;
  const rawProgress = Math.min(scrollY / (heroHeight * 0.7), 1);
  // Smooth easing function for natural animation
  const scrollProgress = rawProgress * rawProgress * (3.0 - 2.0 * rawProgress);

  // Calculate transform values
  const startScale = 1;
  const endScale = 0.12; // Perfect navbar size to match original
  const scale = startScale - (startScale - endScale) * scrollProgress;

  // Position calculations - refined for precise navbar positioning
  const startX = 0; // Center
  const startY = 0; // Center
  const endX = typeof window !== 'undefined' ? -window.innerWidth * 0.38 : -300; // Move to left for navbar center
  const endY = typeof window !== 'undefined' ? -window.innerHeight * 0.47 : -300; // Move to top navbar height

  const translateX = startX + (endX - startX) * scrollProgress;
  const translateY = startY + (endY - startY) * scrollProgress;

  // Opacity calculation
  const opacity = scrollProgress < 0.9 ? 1 : 1 - ((scrollProgress - 0.9) / 0.1);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%) translate(${translateX}px, ${translateY}px) scale(${scale})`,
        zIndex: 100,
        transition: 'none',
        opacity: opacity,
        pointerEvents: scrollProgress > 0.8 ? 'auto' : 'none'
      }}
    >
      <Link href="/" data-testid="link-animated-logo">
        <img 
          src="/cobblefox-white-logo.png" 
          alt="Cobblefox" 
          style={{
            width: '60vw',
            maxWidth: '800px',
            minWidth: '400px',
            height: 'auto',
            filter: scrollProgress > 0.5 ? 'brightness(1.2)' : 'brightness(1)'
          }}
          data-testid="animated-logo"
        />
      </Link>
    </div>
  );
}