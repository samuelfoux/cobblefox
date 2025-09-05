export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover video-effects"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          filter: 'brightness(0.9) contrast(1.1)',
          transform: 'scale(1.05)'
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
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Logo overlay to make embedded logo more prominent */}
      <div className="absolute inset-0 flex items-center justify-between px-8 pointer-events-none">
        <div className="text-6xl lg:text-8xl font-black text-purple-500 opacity-80 logo-overlay">
          COBBLE
        </div>
        <div className="text-6xl lg:text-8xl font-black text-purple-500 opacity-80 logo-overlay">
          FOX
        </div>
      </div>
      
      
    </section>
  );
}