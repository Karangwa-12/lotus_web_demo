import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ServiceCardProps {
  name: string;
  duration: string;
  price: string;
  description: string;
  image: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ name, duration, price, description, image }) => {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-serif font-semibold text-sage-900 mb-2">{name}</h3>
        <p className="text-sage-600 text-sm mb-3">{description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-terracotta-600 font-semibold text-lg">{price}</span>
          <span className="text-sage-500 text-sm">{duration}</span>
        </div>
        <Button className="w-full bg-sage-600 hover:bg-sage-700 text-white">
          Book Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;