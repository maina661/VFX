
import React from 'react';
import { useScrollObserver } from '../hooks/useScrollObserver';

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, children, className = 'py-20 lg:py-32' }) => {
  const { ref, isVisible } = useScrollObserver({ threshold: 0.1 });

  return (
    <section
      id={id}
      ref={ref}
      className={`container mx-auto px-6 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
