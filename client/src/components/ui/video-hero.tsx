export default function VideoHero() {
  return (
    <section className="relative w-full overflow-hidden z-10" style={{ height: '100vh' }}>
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
          top: '50%',
          left: '50%',
          width: '100%',
          height: '120%',
          objectFit: 'cover',
          zIndex: 1,
          filter: 'brightness(0.9) contrast(1.1)',
          transform: 'translate(-50%, -50%) scale(1.2)',
          minWidth: '100%',
          minHeight: '100%'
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
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 3
      }}>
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
      </div>
      
      {/* Top gradient overlay for navigation visibility */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        height: '8rem', 
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.2), transparent)', 
        zIndex: 4,
        pointerEvents: 'none'
      }} />
      
      
    </section>
  );
}