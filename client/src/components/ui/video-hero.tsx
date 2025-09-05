export default function VideoHero() {
  return (
    <section className="relative w-full z-10" style={{ height: '100vh' }}>
      {/* Video Background */}
      <video
        className="video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: -1,
          filter: 'brightness(0.9) contrast(1.1)'
        }}
        ref={(video) => {
          if (video) {
            video.playbackRate = 3.0;
          }
        }}
        data-testid="hero-video"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Subtle overlay for video enhancement */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        backgroundColor: 'rgba(0,0,0,0.1)', 
        zIndex: -1 
      }} />
      
      {/* Top gradient overlay for navigation visibility */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        height: '8rem', 
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.2), transparent)', 
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      {/* COBBLEFOX Logo Overlay */}
      <div style={{
        position: 'fixed',
        top: '45%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2,
        pointerEvents: 'none',
        mixBlendMode: 'screen'
      }}>
        <img 
          src="/cobblefox-white-logo.png" 
          alt="COBBLEFOX" 
          className="hero-logo-glow"
          style={{
            width: '50vw',
            maxWidth: '600px',
            minWidth: '280px',
            height: 'auto',
            opacity: 0.9
          }}
        />
      </div>
      
      
    </section>
  );
}