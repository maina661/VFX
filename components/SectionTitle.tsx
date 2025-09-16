
import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-5xl font-cinzel font-bold uppercase tracking-wider">
        {children}
      </h2>
      <div className="w-24 h-1 bg-gold mx-auto mt-4"></div>
    </div>
  );
};

export default SectionTitle;
