import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-serif font-bold text-sage-900">
              LOTUS SPA
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-sage-700 hover:text-terracotta-600 transition-colors">Home</a>
            <a href="#services" className="text-sage-700 hover:text-terracotta-600 transition-colors">Services</a>
            <a href="#treatments" className="text-sage-700 hover:text-terracotta-600 transition-colors">Treatments</a>
            <a href="#team" className="text-sage-700 hover:text-terracotta-600 transition-colors">Team</a>
            <a href="#contact" className="text-sage-700 hover:text-terracotta-600 transition-colors">Contact</a>
            <Button className="bg-terracotta-600 hover:bg-terracotta-700 text-white">
              Book Now
            </Button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-sage-700 hover:text-terracotta-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-sage-200">
            <div className="flex flex-col space-y-2">
              <a href="#home" className="text-sage-700 hover:text-terracotta-600 py-2">Home</a>
              <a href="#services" className="text-sage-700 hover:text-terracotta-600 py-2">Services</a>
              <a href="#treatments" className="text-sage-700 hover:text-terracotta-600 py-2">Treatments</a>
              <a href="#team" className="text-sage-700 hover:text-terracotta-600 py-2">Team</a>
              <a href="#contact" className="text-sage-700 hover:text-terracotta-600 py-2">Contact</a>
              <Button className="bg-terracotta-600 hover:bg-terracotta-700 text-white mt-2">
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;