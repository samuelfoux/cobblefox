import { useState, useEffect } from "react";
import { Link } from "wouter";

export default function AnimatedLogo() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    let targetScrollY = 0;
    let isAnimating = false;
    
    const handleScroll = (e: Event) => {
      const currentScrollY = window.scrollY;
      const heroHeight = window.innerHeight * 1.1;
      const animationZoneHeight = heroHeight * 0.4;
      
      // Check if we're in animation zone
      if (currentScrollY > 0 && currentScrollY <= animationZoneHeight && !animationComplete) {
        // We're in animation zone - control scrolling
        isAnimating = true;
        targetScrollY = Math.min(currentScrollY, animationZoneHeight);
        
        // Check if animation should be complete
        const progress = targetScrollY / animationZoneHeight;
        if (progress >= 0.95) {
          setAnimationComplete(true);
          isAnimating = false;
        } else {
          // Prevent scrolling past animation zone
          e.preventDefault();
          window.scrollTo({ top: targetScrollY, behavior: 'auto' });
        }
      } else if (currentScrollY > animationZoneHeight && !animationComplete) {
        // Trying to scroll past animation - bring back to animation zone
        e.preventDefault();
        window.scrollTo({ top: animationZoneHeight * 0.9, behavior: 'auto' });
        targetScrollY = animationZoneHeight * 0.9;
      }
      
      setScrollY(targetScrollY || currentScrollY);
      setIsVisible(currentScrollY < heroHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: false });
    window.addEventListener("wheel", handleScroll, { passive: false });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleScroll);
    };
  }, [animationComplete]);

  // Calculate animation progress with strict control
  const heroHeight = typeof window !== 'undefined' ? window.innerHeight * 1.1 : 1000;
  const animationZoneHeight = heroHeight * 0.4; // Animation zone
  const rawProgress = Math.min(scrollY / animationZoneHeight, 1);
  // Smooth easing function for natural animation
  const scrollProgress = animationComplete ? 1 : rawProgress * rawProgress * (3.0 - 2.0 * rawProgress);

  // Calculate transform values
  const startScale = 1;
  const endScale = 0.08; // Smaller to match navbar logo size
  const scale = startScale - (startScale - endScale) * scrollProgress;

  // Position calculations - precise navbar center positioning
  const startX = 0; // Center of screen
  const startY = 0; // Center of screen
  // Calculate exact navbar center position
  const endX = 0; // Stay centered horizontally
  const endY = typeof window !== 'undefined' ? -(window.innerHeight * 0.5) + 32 : -300; // Move to navbar height (64px / 2 = 32px from center)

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