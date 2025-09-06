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
      
      {/* Simple dark overlay for navigation readability */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.4) 100%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      {/* COBBLEFOX Logo Overlay - Perfectly positioned to cover video logo */}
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
            width: '62vw',
            maxWidth: '750px',
            minWidth: '380px',
            height: 'auto',
            position: 'relative',
            top: '0px',
            left: '0px'
          }}
        />
      </div>
      
    </section>
  );
}