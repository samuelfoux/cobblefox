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
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: -1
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
      
      {/* Dark overlay with logo area masked out */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: `
          linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.35) 100%),
          radial-gradient(ellipse 650px 100px at 50% 50%, transparent 45%, rgba(0,0,0,0.8) 70%)
        `,
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      {/* COBBLEFOX Logo Overlay */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2,
        pointerEvents: 'none'
      }}>
        <img 
          src="/cobblefox-overlay-logo.png" 
          alt="COBBLEFOX" 
          style={{
            width: '720px',
            height: 'auto',
            transform: 'scale(1.3)',
            filter: 'brightness(1.1) drop-shadow(0 0 10px rgba(255,255,255,0.3))'
          }}
        />
      </div>
      
    </section>
  );
}