export default function VideoHero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: '100vh', backgroundColor: 'black' }}>
      {/* Video Background */}
      <video
        className="video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          position: 'fixed',
          top: '-5px',
          left: '-5px',
          width: 'calc(100vw + 10px)',
          height: 'calc(100vh + 10px)',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: -2
        }}
        ref={(video) => {
          if (video) {
            video.playbackRate = 1.6;
            video.addEventListener('loadeddata', () => {
              console.log('Video loaded successfully');
            });
            video.addEventListener('error', (e) => {
              console.error('Video error:', e);
            });
          }
        }}
        data-testid="hero-video"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Simple dark overlay for navigation readability */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.2) 100%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />
      
      {/* COBBLEFOX Logo Overlay - Anchored to video, not viewport */}
      <div style={{
        position: 'absolute',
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