import { useState, useEffect, useRef } from "react";

const HERO_VIDEO = "/scientistv_1758277739086.mp4?v=20250919";

export default function VideoHero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, []);

  return (
    <section className="relative w-full overflow-hidden z-10" style={{ height: '110vh' }}>
      {/* Video Background */}
      {!videoLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-800 z-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
        </div>
      )}
      <video
        key={HERO_VIDEO}
        src={HERO_VIDEO}
        className="video-effects"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={() => setVideoLoaded(true)}
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
          filter: 'brightness(0.5) contrast(1.1)',
          opacity: videoLoaded ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}
        ref={(video) => {
          videoRef.current = video;
          if (video) {
            video.playbackRate = 1.5;
          }
        }}
        data-testid="hero-video"
      />
      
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
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[3] px-4">
        <img 
          src="/cobblefox-white-logo.png" 
          alt="Cobblefox" 
          className="w-[80vw] sm:w-[70vw] md:w-[60vw] max-w-[800px]"
          style={{
            opacity: 1,
            height: 'auto',
            objectFit: 'contain',
            aspectRatio: 'auto',
            maxHeight: '40vh'
          }}
          data-testid="hero-logo-large"
        />
      </div>
      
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