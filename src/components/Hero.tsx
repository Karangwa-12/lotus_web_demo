import React from 'react';
import { Button } from '@/components/ui/button';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-sage-50 to-terracotta-50">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209816331_55016683.webp')`
        }}
      />
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-6xl font-serif font-bold text-sage-900 mb-6">
          LOTUS MASSAGE & SPA
        </h1>
        <p className="text-xl text-sage-700 mb-8 max-w-2xl mx-auto">
          Experience ultimate relaxation and rejuvenation with our premium wellness treatments. 
          Your journey to inner peace begins here.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" className="bg-terracotta-600 hover:bg-terracotta-700 text-white px-8 py-3">
            Book Appointment
          </Button>
          <Button variant="outline" size="lg" className="border-sage-600 text-sage-700 hover:bg-sage-50 px-8 py-3">
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;