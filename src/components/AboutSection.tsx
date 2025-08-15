import React from 'react';

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Title */}
        <h2 className="text-4xl font-bold text-accent font-poppins mb-6 text-center lg:hidden">
          Quem é Gilmara Coutinho
        </h2>
        
        {/* Mobile Image */}
        <div className="flex justify-center mb-8 lg:hidden">
          <div className="relative max-w-xs">
            <img
              src="https://i.ibb.co/tTLqVbbd/Foto-2.jpg"
              alt="Gilmara Coutinho"
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="hidden lg:flex justify-center lg:justify-start">
            <div className="relative max-w-sm">
              <img
                src="https://i.ibb.co/tTLqVbbd/Foto-2.jpg"
                alt="Gilmara Coutinho"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <h2 className="hidden lg:block text-4xl font-bold text-accent font-poppins mb-6">
              Quem é Gilmara Coutinho
            </h2>
            <div className="space-y-4 text-gray-600 font-poppins leading-relaxed">
              <p>
                Sou Gilmara Coutinho, mulher negra, psicóloga, gestalt-terapeuta, arteterapeuta, 
                instrutora de Mindfulness e facilitadora de círculos de mulheres afrocentradas. 
                Minha caminhada é feita de superação, amor pelo cuidado e compromisso com a transformação.
              </p>
              <p>
                Criei métodos terapêuticos que integram psicologia, espiritualidade e saberes 
                afrocentrados. Atendo de forma ética, sensível e profunda, ajudando pessoas a 
                se reconectarem com sua força interior, sua história e sua ancestralidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;