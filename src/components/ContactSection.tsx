import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const ContactSection: React.FC = () => {
  return (
    <section className="py-16 bg-sage-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-sage-900 mb-4">Contact Us</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Ready to begin your wellness journey? Get in touch to book your appointment
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Email Address" type="email" />
                <Input placeholder="Phone Number" type="tel" />
                <Textarea placeholder="Message" rows={4} />
                <Button className="w-full bg-terracotta-600 hover:bg-terracotta-700 text-white">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-sage-900 mb-4">Visit Our Spa</h3>
                <div className="space-y-3 text-sage-600">
                  <p><strong>Address:</strong> KK490ST, House No 5, Opposite IPRC Kicukiro</p>
                  <p><strong>Phone:</strong> +250 794 777 232</p>
                  <p><strong>Hours:</strong> Mon-Sun: 8:00 AM - 8:00 PM</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-sage-900 mb-4">Quick Booking</h3>
                <p className="text-sage-600 mb-4">Call us directly for immediate booking</p>
                <Button className="w-full bg-sage-600 hover:bg-sage-700 text-white">
                  Call Now: +250 794 777 232
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;