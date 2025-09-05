export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          filter: 'brightness(0.9) contrast(1.1)',
          transform: 'translate(-50%, -50%) scale(1.1)'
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