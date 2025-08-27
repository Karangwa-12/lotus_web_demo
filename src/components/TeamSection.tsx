import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const TeamSection: React.FC = () => {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Lead Massage Therapist",
      experience: "8+ years experience",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209828081_099220f0.webp"
    },
    {
      name: "Maria Santos", 
      role: "Beauty Specialist",
      experience: "6+ years experience",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209830084_80783585.webp"
    },
    {
      name: "Lisa Chen",
      role: "Wellness Coordinator", 
      experience: "5+ years experience",
      image: "https://d64gsuwffb70l.cloudfront.net/68ada2678740c08090341fcf_1756209832283_7065f350.webp"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-sage-900 mb-4">Meet Our Expert Team</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Our certified professionals are dedicated to providing you with exceptional wellness experiences
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-sage-900 mb-2">{member.name}</h3>
                <p className="text-terracotta-600 font-medium mb-1">{member.role}</p>
                <p className="text-sage-500 text-sm">{member.experience}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;