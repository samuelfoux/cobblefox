export default function VideoHero() {
  return (
    <section className="relative w-full overflow-hidden z-10" style={{ height: '100vh' }}>
      {/* Video Background */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          filter: 'brightness(0.9) contrast(1.1)',
          width: '100%',
          height: '100%',
          objectFit: 'cover'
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
      <div className="absolute inset-0 bg-black/10" />
      
      {/* Top gradient overlay for navigation visibility */}
      <div className="absolute top-16 left-0 right-0 h-40 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
      
      
    </section>
  );
}