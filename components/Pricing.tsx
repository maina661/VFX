
import React from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const Pricing: React.FC = () => {
  return (
    <SectionWrapper id="pricing" className="bg-black py-20 lg:py-32">
       <div className="bg-dark-bg">
        <SectionTitle>Our Pricing</SectionTitle>
        <div className="text-center text-gray-400 max-w-2xl mx-auto">
            <p>Our pricing is tailored to the unique needs of each project. We offer competitive rates for a range of services, from single-day shoots to full-scale production packages. Please reach out to us for a custom quote, and we'll be happy to discuss your vision and budget.</p>
        </div>
       </div>
    </SectionWrapper>
  );
};

export default Pricing;
