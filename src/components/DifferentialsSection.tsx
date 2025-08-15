import React from 'react';
import { GraduationCap, Leaf, Heart, User, MapPin } from 'lucide-react';

const DifferentialsSection = () => {
  const differentials = [
    {
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      text: "Psicóloga com base afrocentrada e escuta sensível à vivência de mulheres negras."
    },
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      text: "Integração entre psicologia, espiritualidade, arte e ancestralidade."
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      text: "Métodos autorais como Essência Ancestral e AnsiedadeZen."
    },
    {
      icon: <User className="w-8 h-8 text-primary" />,
      text: "Espaços terapêuticos acolhedores, com arte, corpo e natureza."
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      text: "Vivências no Sítio Vale do Sol – um lugar de cura, conexão e paz."
    }
  ];

  return (
    <section id="diferenciais" className="py-20 bg-tertiary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center font-poppins mb-16" style={{ color: '#8a3a91' }}>
          Meus Diferenciais
        </h2>
        
        <div className="space-y-8">
          {/* First row - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentials.slice(0, 3).map((differential, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2">
                    {differential.icon}
                  </div>
                  <p className="text-gray-700 font-poppins leading-relaxed">
                    {differential.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 2 cards centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {differentials.slice(3, 5).map((differential, index) => (
              <div 
                key={index + 3}
                className="bg-white rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2">
                    {differential.icon}
                  </div>
                  <p className="text-gray-700 font-poppins leading-relaxed">
                    {differential.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;