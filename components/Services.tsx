
import React from 'react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';
import { SERVICES } from '../constants';

const ServiceCard: React.FC<{ service: typeof SERVICES[0] }> = ({ service }) => {
  return (
    <div className="bg-black/40 p-8 text-center border border-gray-800 rounded-lg transition-all duration-300 hover:border-gold hover:shadow-2xl hover:shadow-gold/20 transform hover:-translate-y-2">
      {service.icon}
      <h3 className="text-2xl font-bold font-cinzel mb-2">{service.title}</h3>
      <p className="text-gray-400">{service.description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <SectionWrapper id="services" className="bg-black py-20 lg:py-32">
       <div className="bg-dark-bg">
        <SectionTitle>Our Services</SectionTitle>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} />
            ))}
        </div>
       </div>
    </SectionWrapper>
  );
};

export default Services;
