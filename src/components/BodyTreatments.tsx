import React from 'react';
import ServiceCard from './ServiceCard';

const BodyTreatments: React.FC = () => {
  const treatments = [
    {
      name: "Body Scrub",
      duration: "45 minutes",
      price: "25,000 RWF",
      description: "Exfoliating treatment for smooth, radiant skin",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209820963_66c77eb8.webp"
    },
    {
      name: "Reflexology",
      duration: "30 minutes", 
      price: "15,000 RWF",
      description: "Therapeutic foot massage promoting overall wellness",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209833782_ced4c764.webp"
    },
    {
      name: "Makeup & Wedding",
      duration: "2-3 hours",
      price: "100,000 RWF",
      description: "Professional makeup for special occasions",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209820963_66c77eb8.webp"
    },
    {
      name: "Waxing Service",
      duration: "30-60 minutes",
      price: "30,000 RWF", 
      description: "Professional hair removal treatments",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209833782_ced4c764.webp"
    }
  ];

  return (
    <section className="py-16 bg-sage-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-sage-900 mb-4">Body Treatments</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Comprehensive beauty and wellness treatments for your complete transformation
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {treatments.map((treatment, index) => (
            <ServiceCard key={index} {...treatment} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BodyTreatments;