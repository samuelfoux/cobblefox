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
            video.playbackRate = 1.6;
          }
        }}
        data-testid="hero-video"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Gradient overlay for navigation readability starting at 40% from top */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.25) 100%)', 
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      
    </section>
  );
}