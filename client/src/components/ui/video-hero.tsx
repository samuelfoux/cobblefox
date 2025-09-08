import { motion } from "framer-motion";
import { useScrollAnimation, scaleUp, slideInLeft } from "@/hooks/use-scroll-animation";

export default function VideoHero() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="relative w-full overflow-hidden z-10" style={{ height: '110vh' }}>
      {/* Video Background */}
      <video
        className="video-effects"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          filter: 'brightness(0.5) contrast(1.1)'
        }}
        ref={(video) => {
          if (video) {
            video.playbackRate = 1.5;
          }
        }}
        data-testid="hero-video"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Subtle overlay for video enhancement */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        backgroundColor: 'rgba(0,0,0,0.1)', 
        zIndex: 2 
      }} />
      
      {/* Large Cobblefox Logo Overlay */}
      <motion.div 
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={scaleUp}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 3
        }}
      >
        <img 
          src="/cobblefox-white-logo.png" 
          alt="Cobblefox" 
          style={{
            width: '60vw',
            maxWidth: '800px',
            minWidth: '400px',
            height: 'auto',
            opacity: 1
          }}
          data-testid="hero-logo-large"
        />
      </motion.div>
      
      {/* Professional gradient overlay for navigation and logo visibility */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        height: '60%', 
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.05) 90%, transparent 100%)', 
        zIndex: 4,
        pointerEvents: 'none'
      }} />
      
      
    </section>
  );
}