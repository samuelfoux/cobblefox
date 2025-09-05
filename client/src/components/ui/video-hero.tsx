export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden z-10">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          filter: 'brightness(0.9) contrast(1.1)',
          width: '120vw',
          height: '120vh',
          objectFit: 'cover',
          left: '-10vw',
          top: '-10vh'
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