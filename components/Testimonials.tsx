
import React, { useState, useCallback, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';
import { TESTIMONIALS } from '../constants';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex justify-center text-gold mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-gold' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};


const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  }, []);

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  
  useEffect(() => {
    const timer = setTimeout(nextTestimonial, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, nextTestimonial]);

  return (
    <SectionWrapper id="testimonials" className="bg-black py-20 lg:py-32">
      <div className="bg-dark-bg">
        <SectionTitle>What Our Clients Say</SectionTitle>
        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden relative h-64">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                  <StarRating rating={testimonial.rating} />
                  <p className="text-xl italic text-gray-300">"{testimonial.quote}"</p>
                  <p className="mt-4 font-bold text-lg text-gold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={prevTestimonial} className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-16 text-gold text-3xl hover:scale-125 transition-transform">
            &#8249;
          </button>
          <button onClick={nextTestimonial} className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-16 text-gold text-3xl hover:scale-125 transition-transform">
            &#8250;
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;
