export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover video-flash"
        autoPlay
        muted
        loop
        playsInline
        style={{ 
          filter: 'brightness(0.9) contrast(1.1)'
        }}
        ref={(video) => {
          if (video) {
            video.playbackRate = 2.0;
          }
        }}
        data-testid="hero-video"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Content overlay */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-4 logo-flash">
            COBBLEFOX
          </h1>
          <p className="text-xl sm:text-2xl font-light">
            Brand-Focused Marketing Agency
          </p>
        </div>
      </div>
      
    </section>
  );
}