import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
        poster="https://picsum.photos/seed/bg/1920/1080"
      >
        {/* Placeholder video - replace with actual video */}
        <source src="https://assets.mixkit.co/videos/preview/mixkit-a-breathtaking-shot-of-a-person-at-the-top-of-a-40608-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="relative z-20 px-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-cinzel font-bold text-white tracking-widest drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          VFX STUDIO
        </h1>
        <p className="text-xl md:text-2xl mt-4 text-gold font-light tracking-wider drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
          Capturing Moments, Creating Stories
        </p>
        <a
          href="https://wa.me/254112019838"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block bg-gold text-black font-bold uppercase tracking-widest py-3 px-8 border-2 border-gold hover:bg-transparent hover:text-gold transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Book Now
        </a>
      </div>
    </section>
  );
};

export default Hero;