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
      
      {/* Subtle overlay for video enhancement with logo cutout */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        backgroundColor: 'rgba(0,0,0,0.15)', 
        zIndex: -1 
      }} />
      
      {/* Bright spotlight effect for logo area */}
      <div style={{
        position: 'fixed',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '55vw',
        maxWidth: '700px',
        height: '15vh',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, transparent 70%)',
        zIndex: 0,
        pointerEvents: 'none'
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
      
      
    </section>
  );
}