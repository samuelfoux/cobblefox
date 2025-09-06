export default function VideoHero() {
  return (
    <section className="relative w-full" style={{ height: '100vh' }}>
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
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: -2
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
      
      {/* Simple dark overlay for navigation readability */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.5) 100%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      {/* COBBLEFOX Logo Overlay - Perfectly positioned to cover video logo */}
      <div style={{
        position: 'fixed',
        top: '49%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2,
        pointerEvents: 'none'
      }}>
        <img 
          src="/cobblefox-overlay-logo.png" 
          alt="COBBLEFOX" 
          className="logo-float"
          style={{
            width: '68vw',
            maxWidth: '850px',
            minWidth: '420px',
            height: 'auto',
            filter: 'brightness(1.05)'
          }}
        />
      </div>
      
    </section>
  );
}