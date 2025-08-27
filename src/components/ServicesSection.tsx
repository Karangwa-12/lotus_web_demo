import React from 'react';
import ServiceCard from './ServiceCard';

const ServicesSection: React.FC = () => {
  const massageServices = [
    {
      name: "Relax Swedish Massage",
      duration: "60 minutes",
      price: "20,000 RWF",
      description: "Classic relaxation massage with gentle, flowing strokes",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209818248_ce2ecce6.webp"
    },
    {
      name: "Deep Tissue Massage",
      duration: "60 minutes", 
      price: "25,000 RWF",
      description: "Intensive massage targeting muscle tension and knots",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209819624_5a93f17d.webp"
    },
    {
      name: "Sport Massage",
      duration: "60 minutes",
      price: "30,000 RWF", 
      description: "Specialized massage for athletes and active individuals",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209818248_ce2ecce6.webp"
    },
    {
      name: "B2B/Lomi Lomi",
      duration: "60 minutes",
      price: "40,000 RWF",
      description: "Traditional Hawaiian massage with flowing movements",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209819624_5a93f17d.webp"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-sage-900 mb-4">Our Signature Services</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Discover our range of therapeutic treatments designed to restore balance and promote wellness
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {massageServices.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;