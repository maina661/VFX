import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';
import { PORTFOLIO_ITEMS } from '../constants';
import type { PortfolioItem } from '../types';
import { useScrollObserver } from '../hooks/useScrollObserver';

interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center" onClick={onClose}>
      <div className="relative w-full max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-10 right-0 text-white text-4xl">&times;</button>
        {item.type === 'image' ? (
          <img src={item.fullUrl} alt={item.title} className="w-full h-auto max-h-[90vh] object-contain" />
        ) : (
          <div className="aspect-video w-full">
            <iframe
              src={item.fullUrl}
              title={item.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        )}
      </div>
    </div>
  );
};

interface PortfolioCardProps {
  item: PortfolioItem;
  onClick: () => void;
  index: number;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, onClick, index }) => {
  const { ref, isVisible } = useScrollObserver({ threshold: 0.1 });
  
  return (
    <div 
      ref={ref}
      className={`group relative overflow-hidden rounded-lg cursor-pointer transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-xl font-bold font-cinzel text-white">{item.title}</h3>
        <p className="text-gold">{item.category}</p>
      </div>
       {item.type === 'video' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
        </div>
      )}
    </div>
  );
};


const Portfolio: React.FC = () => {
    const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

    const openLightbox = (item: PortfolioItem) => {
        setSelectedItem(item);
    }

    const closeLightbox = () => {
        setSelectedItem(null);
    }
    
    return (
        <SectionWrapper id="portfolio">
            <SectionTitle>Our Work</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PORTFOLIO_ITEMS.map((item, index) => (
                    <PortfolioCard key={item.id} item={item} onClick={() => openLightbox(item)} index={index} />
                ))}
            </div>
            <Lightbox item={selectedItem} onClose={closeLightbox} />
        </SectionWrapper>
    );
};

export default Portfolio;