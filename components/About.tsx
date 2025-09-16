
import React from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about">
      <SectionTitle>About Us</SectionTitle>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-lg text-gray-300">
          <p>
            VFX Studio was born from a passion for storytelling through the lens. We believe every moment has a unique story waiting to be told, and our mission is to capture that essence with cinematic artistry and technical precision.
          </p>
          <p>
            Our lead videographer has over a decade of experience in the industry, working on everything from intimate wedding films to large-scale corporate productions. We pride ourselves on our collaborative approach, working closely with clients to understand their vision and bring it to life in a way that exceeds expectations.
          </p>
          <p>
            Using the latest in camera and drone technology, we create visually stunning narratives that are both emotionally resonant and timeless.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/bts1/400/500" alt="Behind the scenes 1" className="rounded-lg shadow-lg shadow-black/50 hover:scale-105 transition-transform duration-300" />
          <img src="https://picsum.photos/seed/bts2/400/500" alt="Behind the scenes 2" className="rounded-lg shadow-lg shadow-black/50 hover:scale-105 transition-transform duration-300 mt-8" />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
