import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const SpecialOffers: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-terracotta-600 to-terracotta-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Special Offers</h2>
          <p className="text-terracotta-100 max-w-2xl mx-auto">
            Exclusive packages designed for your wellness journey
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-1">
                  <Badge className="bg-terracotta-100 text-terracotta-800 mb-4">
                    BEST VALUE
                  </Badge>
                  <h3 className="text-3xl font-serif font-bold text-sage-900 mb-4">
                    Monthly Wellness Package
                  </h3>
                  <p className="text-sage-600 mb-6">
                    Enjoy unlimited access to our spa services for 11 days per month. 
                    Perfect for maintaining your wellness routine with significant savings.
                  </p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-bold text-terracotta-600">200,000</span>
                    <span className="text-sage-600">RWF/month</span>
                  </div>
                  <Button size="lg" className="bg-terracotta-600 hover:bg-terracotta-700 text-white">
                    Subscribe Now
                  </Button>
                </div>
                <div className="flex-1">
                  <img 
                    src="https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209835810_36775baa.webp"
                    alt="Spa Reception"
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;