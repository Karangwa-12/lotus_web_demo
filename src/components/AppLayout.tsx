import React from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import ServicesSection from './ServicesSection';
import BodyTreatments from './BodyTreatments';
import SpecialOffers from './SpecialOffers';
import TeamSection from './TeamSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-16">
        <section id="home">
          <Hero />
        </section>
        <section id="services">
          <ServicesSection />
        </section>
        <section id="treatments">
          <BodyTreatments />
        </section>
        <SpecialOffers />
        <section id="team">
          <TeamSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
